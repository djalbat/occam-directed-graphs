"use strict";

import { arrayUtilities } from "necessary";

import Edge from "./edge";
import Cycle from "./cycle";
import Vertex from "./vertex";

import { orderIndexes, indexesFromVertexes } from "./utilities/index";
import { orderVertexes, vertexNamesFromVertexes } from "./utilities/vertex";

const { find, first } = arrayUtilities;

export default class DirectedGraph {
  constructor(vertexMap) {
    this.vertexMap = vertexMap;
  }

  getVertexMap() {
    return this.vertexMap;
  }

  getVertexes() {
    const vertexMapValues = Object.values(this.vertexMap),
          vertexes = vertexMapValues; ///

    return vertexes;
  }

  getVertexNames() {
    const vertexMapKeys = Object.keys(this.vertexMap),
          vertexNames = vertexMapKeys;  ///

    return vertexNames;
  }

  getOrderedVertexNames() {
    const vertexes = this.getVertexes();

    orderVertexes(vertexes);

    const orderedVertexes = vertexes, ///
          orderedVertexNames = vertexNamesFromVertexes(orderedVertexes);

    return orderedVertexNames;
  }

  getVertexByVertexName(vertexName) {
    const vertexPresent = this.isVertexPresentByVertexName(vertexName),
          vertex = vertexPresent ?
                     this.vertexMap[vertexName] :
                       null;

    return vertex;
  }

  getEdgesBySourceVertexName(sourceVertexName) {
    const edges = [],
          sourceVertex = this.getVertexByVertexName(sourceVertexName);

    if (sourceVertex !== null) {
      const immediateSuccessorVertexes = sourceVertex.getImmediateSuccessorVertexes(),
            targetVertexes = immediateSuccessorVertexes;  ///

      targetVertexes.forEach((targetVertex) => {
        const edge = Edge.fromSourceVertexAndTargetVertex(sourceVertex, targetVertex);

        edges.push(edge);
      });
    }

    return edges;
  }

  getEdgesByTargetVertexName(targetVertexName) {
    const edges = [],
          targetVertex = this.getVertexByVertexName(targetVertexName);

    if (targetVertex !== null) {
      const immediatePredecessorVertexes = targetVertex.getImmediatePredecessorVertexes(),
            sourceVertexes = immediatePredecessorVertexes;  ///

      sourceVertexes.forEach((sourceVertex) => {
        const edge = Edge.fromSourceVertexAndTargetVertex(sourceVertex, targetVertex);

        edges.push(edge);
      });
    }

    return edges;
  }

  areCyclesPresent() {
    const vertexes = this.getVertexes(),
          cyclesPresent = vertexes.some((vertex) => {
            const sourceVertex = vertex,  ///
                  sourceVertexIndex = sourceVertex.getIndex(),
                  cyclicEdgePresent = vertex.someImmediateSuccessorVertex((immediateSuccessorVertex) => {
                    const targetVertex = immediateSuccessorVertex,  ///
                          targetVertexIndex = targetVertex.getIndex();

                    if (targetVertexIndex < sourceVertexIndex) {
                      return true;
                    }
                  });

            if (cyclicEdgePresent) {
              return true;
            }
          });

    return cyclesPresent;
  }

  getFirstCycle() {
    let firstCycle = null;

    const cyclesPresent = this.areCyclesPresent();

    if (cyclesPresent) {
      const backEdges = this.getBackEdges(),
            firstBackEdge = first(backEdges),
            directedGraph = this, ///
            backEdge = firstBackEdge, ///
            cycle = Cycle.fromBackEdgeAndDirectedGraph(backEdge, directedGraph);

      firstCycle = cycle; ///
    }

    return firstCycle;
  }

  getBackEdges() {
    const backEdges = [],
          vertexes = this.getVertexes();

    vertexes.forEach((vertex) => {
      const sourceVertex = vertex,  ///
            sourceVertexIndex = sourceVertex.getIndex();

      vertex.forEachImmediateSuccessorVertex((immediateSuccessorVertex) => {
        const targetVertex = immediateSuccessorVertex,  ///
              targetVertexIndex = targetVertex.getIndex();

        if (targetVertexIndex < sourceVertexIndex) {
          const edge = Edge.fromSourceVertexAndTargetVertex(sourceVertex, targetVertex),
                backEdge = edge;  ///

          backEdges.push(backEdge);
        }
      });
    });

    return backEdges;
  }

  isEdgePresent(edge) {
    let edgePresent = false;

    const sourceVertexName = edge.getSourceVertexName(),
          targetVertexName = edge.getTargetVertexName(),
          sourceVertex = this.getVertexByVertexName(sourceVertexName),
          targetVertex = this.getVertexByVertexName(targetVertexName);

    if ((targetVertex !== null) && (sourceVertex !== null)) {
      edgePresent = sourceVertex.isEdgePresentByTargetVertex(targetVertex);
    }

    return edgePresent;
  }

  isVertexPresentByVertexName(vertexName) {
    const vertexNames = this.getVertexNames(),
          vertexNamesIncludesVertexName = vertexNames.includes(vertexName),
          vertexPresent = vertexNamesIncludesVertexName;  ///

    return vertexPresent;
  }

  getImmediateSuccessorVertexNamesByVertexName(vertexName) {
    const vertex = this.getVertexByVertexName(vertexName),
          immediateSuccessorVertexNames = vertex.getImmediateSuccessorVertexNames();

    return immediateSuccessorVertexNames;
  }

  getImmediatePredecessorVertexNamesByVertexName(vertexName) {
    const vertex = this.getVertexByVertexName(vertexName),
          immediatePredecessorVertexNames = vertex.getImmediatePredecessorVertexNames();

    return immediatePredecessorVertexNames;
  }

  isEdgePresentBySourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName) {
    const edge = Edge.fromSourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName),
          edgePresent = this.isEdgePresent(edge);

    return edgePresent;
  }

  addVertexByVertexName(vertexName) {
    const vertexPresent = this.isVertexPresentByVertexName(vertexName);

    if (!vertexPresent) {
      const vertexNames = this.getVertexNames(),
            vertexNamesLength = vertexNames.length,
            name = vertexName,  ///
            index = vertexNamesLength, ///
            vertex = Vertex.fromNameAndIndex(name, index);

      this.setVertexByVertexName(vertexName, vertex);
    }

    const vertex = this.getVertexByVertexName(vertexName);

    return vertex;
  }

  removeVertexByVertexName(vertexName, filterBackEdges = true) {
    const vertexPresent = this.isVertexPresentByVertexName(vertexName);

    if (!vertexPresent) {
      return;
    }

    const vertex = this.getVertexByVertexName(vertexName);

    vertex.forEachImmediateSuccessorVertex((immediateSuccessVertex) => {
      const immediatePredecessorVertex = vertex;  ///

      immediateSuccessVertex.removeImmediatePredecessorVertex(immediatePredecessorVertex);
    });

    vertex.forEachImmediatePredecessorVertex((immediatePredecessorVertex) => {
      const immediateSuccessVertex = vertex;  ///

      immediatePredecessorVertex.removeImmediateSuccessorVertex(immediateSuccessVertex);
    });

    this.deleteVertexByVertexName(vertexName);

    const vertexes = this.getVertexes(),
          deletedVertex = vertex, ///
          deletedVertexIndex = deletedVertex.getIndex();

    vertexes.forEach((vertex) => {
      const vertexIndex = vertex.getIndex();

      if (vertexIndex > deletedVertexIndex) {
        vertex.decrementIndex();
      }
    });

    if (filterBackEdges) {
      this.filterBackEdges();
    }
  }

  addVertexesByVertexNames(vertexNames) {
    vertexNames.forEach((vertexName) => {
      this.addVertexByVertexName(vertexName);
    });
  }

  removeVertexesByVertexNames(vertexNames, filterBackEdges = true) {
    vertexNames.forEach((vertexName) => {
      const filterBackEdges = false;

      this.removeVertexByVertexName(vertexName, filterBackEdges);
    });

    if (filterBackEdges) {
      this.filterBackEdges();
    }
  }

  addEdge(edge) {
    const sourceVertexName = edge.getSourceVertexName(),
          targetVertexName = edge.getTargetVertexName();

    if (sourceVertexName === targetVertexName) {
      return;
    }

    const sourceVertex = this.addVertexByVertexName(sourceVertexName),
          targetVertex = this.addVertexByVertexName(targetVertexName),
          edgePresent = sourceVertex.isEdgePresentByTargetVertex(targetVertex);

    if (edgePresent) {
      return;
    }

    const sourceVertexIndex = sourceVertex.getIndex(),
          targetVertexIndex = targetVertex.getIndex();

    if (sourceVertexIndex > targetVertexIndex) {
      this.reorderVertexesBySourceVertexAndTargetVertex(sourceVertex, targetVertex);
    }

    const immediatePredecessorVertex = sourceVertex, ///
          immediateSuccessorVertex = targetVertex; ///

    immediatePredecessorVertex.addImmediateSuccessorVertex(immediateSuccessorVertex);

    immediateSuccessorVertex.addImmediatePredecessorVertex(immediatePredecessorVertex);
  }

  addEdges(edges) {
    edges.forEach((edge) => {
      this.addEdge(edge);
    });
  }

  removeEdge(edge, removeStrandedVertexes = false) {
    const edgePresent = this.isEdgePresent(edge);

    if (!edgePresent) {
      return;
    }

    const edgeCyclic = this.isEdgeCyclic(edge),
          filterBackEdges = edgeCyclic, ///
          sourceVertexName = edge.getSourceVertexName(),
          targetVertexName = edge.getTargetVertexName(),
          sourceVertex = this.getVertexByVertexName(sourceVertexName),
          targetVertex = this.getVertexByVertexName(targetVertexName);

    sourceVertex.removeImmediateSuccessorVertex(targetVertex);

    targetVertex.removeImmediatePredecessorVertex(sourceVertex);

    if (removeStrandedVertexes) {
      const filterBackEdges = false,
            sourceVertexStranded = sourceVertex.isStranded(),
            targetVertexStranded = targetVertex.isStranded();

      if (sourceVertexStranded) {
        this.removeVertexByVertexName(sourceVertexName, filterBackEdges);
      }

      if (targetVertexStranded) {
        this.removeVertexByVertexName(targetVertexName, filterBackEdges);
      }
    }

    if (filterBackEdges) {
      this.filterBackEdges();
    }
  }

  removeEdges(edges, removeStrandedVertexes = false) {
    edges.forEach((edge) => {
      this.removeEdge(edge, removeStrandedVertexes);
    });
  }

  removeAllEdgesAndVertexes() {
    this.vertexMap = {};
  }

  addEdgeBySourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName) {
    const edge = Edge.fromSourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName);

    this.addEdge(edge);
  }

  reorderVertexesBySourceVertexAndTargetVertex(sourceVertex, targetVertex) {
    const sourceVertexForwardsReachable = targetVertex.isVertexForwardsReachable(sourceVertex);

    if (sourceVertexForwardsReachable) {
      return;
    }

    const forwardsReachableVertexes = targetVertex.retrieveForwardsReachableVertexes(),
          backwardsReachableVertexes = sourceVertex.retrieveBackwardsReachableVertexes();

    orderVertexes(backwardsReachableVertexes);

    orderVertexes(forwardsReachableVertexes);

    const reachableVertexes = [
            ...backwardsReachableVertexes,
            ...forwardsReachableVertexes
          ],
          reachableIndexes = indexesFromVertexes(reachableVertexes);

    orderIndexes(reachableIndexes);

    reachableVertexes.forEach((reachableVertex, index) => {
      const reachableIndex = reachableIndexes[index];

      index = reachableIndex; ///

      reachableVertex.setIndex(index);
    });
  }

  isEdgeCyclic(edge) {
    const sourceVertexName = edge.getSourceVertexName(),
          targetVertexName = edge.getTargetVertexName(),
          sourceVertex = this.getVertexByVertexName(sourceVertexName),
          targetVertex = this.getVertexByVertexName(targetVertexName),
          sourceVertexReachable = targetVertex.isVertexReachable(sourceVertex),
          edgeCyclic = sourceVertexReachable; ///

    return edgeCyclic;
  }

  filterBackEdges() {
    const backEdges = this.getBackEdges(),
          edges = backEdges;  ///

    edges.forEach((edge) => {
      const sourceVertexName = edge.getSourceVertexName(),
            targetVertexName = edge.getTargetVertexName(),
            sourceVertex = this.getVertexByVertexName(sourceVertexName),
            targetVertex = this.getVertexByVertexName(targetVertexName),
            sourceVertexForwardsReachable = targetVertex.isVertexForwardsReachable(sourceVertex);

      if (!sourceVertexForwardsReachable) {
        this.reorderVertexesBySourceVertexAndTargetVertex(sourceVertex, targetVertex);
      }
    });
  }

  findStrandedVertexes() {
    const vertexes = this.getVertexes(),
          strandedVertexes = find(vertexes, (vertex) => {
            const vertexStranded = vertex.isStranded();

            if (vertexStranded) {
              return true;
            }
          });

    return strandedVertexes;
  }

  setVertexByVertexName(vertexName, vertex) {
    this.vertexMap[vertexName] = vertex;
  }

  deleteVertexByVertexName(vertexName) {
    delete this.vertexMap[vertexName];
  }

  deleteStrandedVertexes() {
    const strandedVertexes = this.findStrandedVertexes(),
          strandedVertexNames = strandedVertexes.map((strandedVertex) => {
            const strandedVertexName = strandedVertex.getName();

            this.deleteVertexByVertexName(strandedVertexName);

            return strandedVertexName;
          });

    return strandedVertexNames;
  }

  static fromNothing() {
    const vertexMap = {},
          directedGraph = new DirectedGraph(vertexMap);
    
    return directedGraph;    
  }
}
