import { Background, BackgroundVariant, Controls, MiniMap, Panel, ReactFlow, ReactFlowProvider, useNodesState, useReactFlow, type NodeMouseHandler } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { NoProjectState } from "@/components/layout/NoProjectState";
import { EDGE_KINDS, EDGE_KIND_ORDER, NODE_KINDS, NODE_KIND_ORDER } from "@/constants";
import { useProjectData } from "@/hooks/useProjectData";
import { computeLayout } from "@/lib/layout";
import { useArchitectureStore } from "@/stores/architectureStore";
import { useGraphPrefs, useGraphStore } from "@/stores/graphStore";
import type { AnalysisResult, Project } from "@/types";
import type { Adjacency } from "@/lib/graph";
import { CodeNode } from "./CodeNode";
import { buildGraphModel, type CodeFlowNode } from "./graphModel";
import { GraphToolbar } from "./GraphToolbar";
import { NodeDetailsPanel } from "./NodeDetailsPanel";

const nodeTypes = { code: CodeNode };

interface CanvasProps {
  project: Project;
  analysis: AnalysisResult;
  adjacency: Adjacency;
}

function GraphCanvas({ project, analysis, adjacency }: CanvasProps) {
  const navigate = useNavigate();
  const prefs = useGraphPrefs(project.id);
  const setPrefs = useGraphStore((s) => s.setPrefs);
  const savedPositions = useGraphStore((s) => s.positions[project.id]?.[prefs.layout]);
  const layoutVersion = useGraphStore((s) => s.layoutVersion);
  const selectedId = useGraphStore((s) => s.selectedNodeId);
  const query = useGraphStore((s) => s.query);
  const select = useGraphStore((s) => s.select);
  const setNodePosition = useGraphStore((s) => s.setNodePosition);
  const resetPositions = useGraphStore((s) => s.resetPositions);
  const selectInExplorer = useArchitectureStore((s) => s.select);
  const { fitView, setCenter, getNode } = useReactFlow<CodeFlowNode>();

  const [nodes, setNodes, onNodesChange] = useNodesState<CodeFlowNode>([]);

  const computed = useMemo(() => computeLayout(prefs.layout, project.files, project.edges), [prefs.layout, project.files, project.edges]);
  const positions = useMemo(() => ({ ...computed, ...savedPositions }), [computed, savedPositions]);

  const model = useMemo(
    () => buildGraphModel({ project, adjacency, analysis, positions, prefs, selectedId, query }),
    [project, adjacency, analysis, positions, prefs, selectedId, query]
  );

  const focusNode = useCallback(
    (id: string, zoom = 1.05) => {
      const n = getNode(id);
      if (!n) return;
      const w = n.measured?.width ?? 210;
      const h = n.measured?.height ?? 64;
      void setCenter(n.position.x + w / 2, n.position.y + h / 2, { zoom, duration: 500 });
    },
    [getNode, setCenter]
  );

  const lastKey = useRef("");
  useEffect(() => {
    const key = `${project.id}|${prefs.layout}|${layoutVersion}`;
    const relayout = key !== lastKey.current;
    lastKey.current = key;
    setNodes((prev) => {
      const prevById = new Map(prev.map((n) => [n.id, n]));
      return model.nodes.map((n) => {
        const old = prevById.get(n.id);
        return old && !relayout ? { ...old, data: n.data } : n;
      });
    });
    if (relayout) {
      const target = selectedId && model.nodes.some((n) => n.id === selectedId) ? selectedId : null;
      const t = window.setTimeout(() => {
        if (target) focusNode(target);
        else void fitView({ padding: 0.2, duration: 450 });
      }, 120);
      return () => window.clearTimeout(t);
    }
    // selectedId is intentionally omitted: only re-centre when the layout identity changes
  }, [model, project.id, prefs.layout, layoutVersion]);

  const onNodeClick: NodeMouseHandler = useCallback((_, node) => select(node.id === selectedId ? null : node.id), [select, selectedId]);

  const focusAndSelect = useCallback(
    (id: string) => {
      // make sure the target is visible even if its type is filtered out
      const file = project.files.find((f) => f.id === id);
      if (file && prefs.hiddenKinds.includes(file.kind)) setPrefs(project.id, { hiddenKinds: prefs.hiddenKinds.filter((k) => k !== file.kind) });
      select(id);
      useGraphStore.getState().setQuery("");
      window.setTimeout(() => focusNode(id), 80);
    },
    [project, prefs.hiddenKinds, setPrefs, select, focusNode]
  );

  const selectedFile = selectedId ? project.files.find((f) => f.id === selectedId) : undefined;

  return (
    <div className="flex h-full flex-col">
      <GraphToolbar
        project={project}
        analysis={analysis}
        prefs={prefs}
        nodeCount={model.nodes.length}
        edgeCount={model.edges.length}
        onPrefs={(patch) => setPrefs(project.id, patch)}
        onReset={() => resetPositions(project.id, prefs.layout)}
        onFocus={focusAndSelect}
      />
      <div className="relative min-h-0 flex-1">
        <ReactFlow
          nodes={nodes}
          edges={model.edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onNodeClick={onNodeClick}
          onPaneClick={() => select(null)}
          onNodeDragStop={(_, node) => setNodePosition(project.id, prefs.layout, node.id, node.position)}
          minZoom={0.1}
          maxZoom={2.2}
          nodesConnectable={false}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          proOptions={{ hideAttribution: true }}
          className="bg-app"
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="var(--line)" />
          <Controls showInteractive={false} position="bottom-left" />
          {prefs.showMiniMap && (
            <MiniMap
              pannable
              zoomable
              position="bottom-right"
              style={{ right: selectedFile ? 348 : 12, transition: "right .2s" }}
              maskColor="color-mix(in srgb, var(--app) 70%, transparent)"
              nodeColor={(n) => NODE_KINDS[(n as CodeFlowNode).data.file.kind].color}
              nodeStrokeWidth={0}
            />
          )}
          <Panel position="top-left" className="!m-3 hidden md:block">
            <div className="glass flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-line px-3 py-2 text-[11px] text-muted">
              {NODE_KIND_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm" style={{ background: NODE_KINDS[k].color }} />
                  {NODE_KINDS[k].label}
                </span>
              ))}
              <span className="h-3 w-px bg-line" />
              {EDGE_KIND_ORDER.map((k) => (
                <span key={k} className="flex items-center gap-1.5">
                  <svg width="18" height="6"><line x1="0" y1="3" x2="18" y2="3" stroke={EDGE_KINDS[k].color} strokeWidth="2" strokeDasharray={EDGE_KINDS[k].dash} /></svg>
                  {EDGE_KINDS[k].label}
                </span>
              ))}
              {prefs.showCycles && analysis.cycles.length > 0 && (
                <span className="flex items-center gap-1.5 text-danger">
                  <span className="h-0.5 w-4 bg-danger" /> Cycle
                </span>
              )}
            </div>
          </Panel>
        </ReactFlow>

        {model.nodes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <p className="rounded-xl border border-dashed border-line bg-card/80 px-5 py-4 text-sm text-muted">All node types are filtered out – adjust the filters.</p>
          </div>
        )}

        <AnimatePresence>
          {selectedFile && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 bottom-0 z-20 h-[58%] md:inset-x-auto md:bottom-3 md:right-3 md:top-3 md:h-auto md:w-[332px]"
            >
              <NodeDetailsPanel
                project={project}
                analysis={analysis}
                adjacency={adjacency}
                file={selectedFile}
                transitive={prefs.transitive}
                onTransitive={(v) => setPrefs(project.id, { transitive: v })}
                onClose={() => select(null)}
                onFocus={focusAndSelect}
                onOpenExplorer={() => {
                  selectInExplorer(project.id, selectedFile.id);
                  navigate("/architecture");
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function GraphPage() {
  const { project, analysis, adjacency } = useProjectData();
  if (!project || !analysis || !adjacency) return <NoProjectState />;
  return (
    <div className="h-full">
      <ReactFlowProvider>
        <GraphCanvas key={project.id} project={project} analysis={analysis} adjacency={adjacency} />
      </ReactFlowProvider>
    </div>
  );
}
