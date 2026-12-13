"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return DirectedGraph;
    }
});
const _necessary = require("necessary");
const _edge = /*#__PURE__*/ _interop_require_default(require("./edge"));
const _cycle = /*#__PURE__*/ _interop_require_default(require("./cycle"));
const _vertex = /*#__PURE__*/ _interop_require_default(require("./vertex"));
const _index = require("./utilities/index");
const _vertex1 = require("./utilities/vertex");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const { find, first } = _necessary.arrayUtilities;
class DirectedGraph {
    constructor(vertexMap){
        this.vertexMap = vertexMap;
    }
    getVertexMap() {
        return this.vertexMap;
    }
    getVertexes() {
        const vertexMapValues = Object.values(this.vertexMap), vertexes = vertexMapValues; ///
        return vertexes;
    }
    getVertexNames() {
        const vertexMapKeys = Object.keys(this.vertexMap), vertexNames = vertexMapKeys; ///
        return vertexNames;
    }
    getOrderedVertexNames() {
        const vertexes = this.getVertexes();
        (0, _vertex1.orderVertexes)(vertexes);
        const orderedVertexes = vertexes, orderedVertexNames = (0, _vertex1.vertexNamesFromVertexes)(orderedVertexes);
        return orderedVertexNames;
    }
    getVertexByVertexName(vertexName) {
        const vertexPresent = this.isVertexPresentByVertexName(vertexName), vertex = vertexPresent ? this.vertexMap[vertexName] : null;
        return vertex;
    }
    getEdgesBySourceVertexName(sourceVertexName) {
        const edges = [], sourceVertex = this.getVertexByVertexName(sourceVertexName);
        if (sourceVertex !== null) {
            const immediateSuccessorVertexes = sourceVertex.getImmediateSuccessorVertexes(), targetVertexes = immediateSuccessorVertexes; ///
            targetVertexes.forEach((targetVertex)=>{
                const edge = _edge.default.fromSourceVertexAndTargetVertex(sourceVertex, targetVertex);
                edges.push(edge);
            });
        }
        return edges;
    }
    getEdgesByTargetVertexName(targetVertexName) {
        const edges = [], targetVertex = this.getVertexByVertexName(targetVertexName);
        if (targetVertex !== null) {
            const immediatePredecessorVertexes = targetVertex.getImmediatePredecessorVertexes(), sourceVertexes = immediatePredecessorVertexes; ///
            sourceVertexes.forEach((sourceVertex)=>{
                const edge = _edge.default.fromSourceVertexAndTargetVertex(sourceVertex, targetVertex);
                edges.push(edge);
            });
        }
        return edges;
    }
    areCyclesPresent() {
        const vertexes = this.getVertexes(), cyclesPresent = vertexes.some((vertex)=>{
            const sourceVertex = vertex, sourceVertexIndex = sourceVertex.getIndex(), cyclicEdgePresent = vertex.someImmediateSuccessorVertex((immediateSuccessorVertex)=>{
                const targetVertex = immediateSuccessorVertex, targetVertexIndex = targetVertex.getIndex();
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
            const backEdges = this.getBackEdges(), firstBackEdge = first(backEdges), directedGraph = this, backEdge = firstBackEdge, cycle = _cycle.default.fromBackEdgeAndDirectedGraph(backEdge, directedGraph);
            firstCycle = cycle; ///
        }
        return firstCycle;
    }
    getBackEdges() {
        const backEdges = [], vertexes = this.getVertexes();
        vertexes.forEach((vertex)=>{
            const sourceVertex = vertex, sourceVertexIndex = sourceVertex.getIndex();
            vertex.forEachImmediateSuccessorVertex((immediateSuccessorVertex)=>{
                const targetVertex = immediateSuccessorVertex, targetVertexIndex = targetVertex.getIndex();
                if (targetVertexIndex < sourceVertexIndex) {
                    const edge = _edge.default.fromSourceVertexAndTargetVertex(sourceVertex, targetVertex), backEdge = edge; ///
                    backEdges.push(backEdge);
                }
            });
        });
        return backEdges;
    }
    isEdgePresent(edge) {
        let edgePresent = false;
        const sourceVertexName = edge.getSourceVertexName(), targetVertexName = edge.getTargetVertexName(), sourceVertex = this.getVertexByVertexName(sourceVertexName), targetVertex = this.getVertexByVertexName(targetVertexName);
        if (targetVertex !== null && sourceVertex !== null) {
            edgePresent = sourceVertex.isEdgePresentByTargetVertex(targetVertex);
        }
        return edgePresent;
    }
    isVertexPresentByVertexName(vertexName) {
        const vertexNames = this.getVertexNames(), vertexNamesIncludesVertexName = vertexNames.includes(vertexName), vertexPresent = vertexNamesIncludesVertexName; ///
        return vertexPresent;
    }
    getImmediateSuccessorVertexNamesByVertexName(vertexName) {
        const vertex = this.getVertexByVertexName(vertexName), immediateSuccessorVertexNames = vertex.getImmediateSuccessorVertexNames();
        return immediateSuccessorVertexNames;
    }
    getImmediatePredecessorVertexNamesByVertexName(vertexName) {
        const vertex = this.getVertexByVertexName(vertexName), immediatePredecessorVertexNames = vertex.getImmediatePredecessorVertexNames();
        return immediatePredecessorVertexNames;
    }
    isEdgePresentBySourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName) {
        const edge = _edge.default.fromSourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName), edgePresent = this.isEdgePresent(edge);
        return edgePresent;
    }
    addVertexByVertexName(vertexName) {
        const vertexPresent = this.isVertexPresentByVertexName(vertexName);
        if (!vertexPresent) {
            const vertexNames = this.getVertexNames(), vertexNamesLength = vertexNames.length, name = vertexName, index = vertexNamesLength, vertex = _vertex.default.fromNameAndIndex(name, index);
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
        vertex.forEachImmediateSuccessorVertex((immediateSuccessVertex)=>{
            const immediatePredecessorVertex = vertex; ///
            immediateSuccessVertex.removeImmediatePredecessorVertex(immediatePredecessorVertex);
        });
        vertex.forEachImmediatePredecessorVertex((immediatePredecessorVertex)=>{
            const immediateSuccessVertex = vertex; ///
            immediatePredecessorVertex.removeImmediateSuccessorVertex(immediateSuccessVertex);
        });
        this.deleteVertexByVertexName(vertexName);
        const vertexes = this.getVertexes(), deletedVertex = vertex, deletedVertexIndex = deletedVertex.getIndex();
        vertexes.forEach((vertex)=>{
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
        vertexNames.forEach((vertexName)=>{
            this.addVertexByVertexName(vertexName);
        });
    }
    removeVertexesByVertexNames(vertexNames, filterBackEdges = true) {
        vertexNames.forEach((vertexName)=>{
            const filterBackEdges = false;
            this.removeVertexByVertexName(vertexName, filterBackEdges);
        });
        if (filterBackEdges) {
            this.filterBackEdges();
        }
    }
    addEdge(edge) {
        const sourceVertexName = edge.getSourceVertexName(), targetVertexName = edge.getTargetVertexName();
        if (sourceVertexName === targetVertexName) {
            return;
        }
        const sourceVertex = this.addVertexByVertexName(sourceVertexName), targetVertex = this.addVertexByVertexName(targetVertexName), edgePresent = sourceVertex.isEdgePresentByTargetVertex(targetVertex);
        if (edgePresent) {
            return;
        }
        const sourceVertexIndex = sourceVertex.getIndex(), targetVertexIndex = targetVertex.getIndex();
        if (sourceVertexIndex > targetVertexIndex) {
            this.reorderVertexesBySourceVertexAndTargetVertex(sourceVertex, targetVertex);
        }
        const immediatePredecessorVertex = sourceVertex, immediateSuccessorVertex = targetVertex; ///
        immediatePredecessorVertex.addImmediateSuccessorVertex(immediateSuccessorVertex);
        immediateSuccessorVertex.addImmediatePredecessorVertex(immediatePredecessorVertex);
    }
    addEdges(edges) {
        edges.forEach((edge)=>{
            this.addEdge(edge);
        });
    }
    removeEdge(edge, removeStrandedVertexes = false) {
        const edgePresent = this.isEdgePresent(edge);
        if (!edgePresent) {
            return;
        }
        const edgeCyclic = this.isEdgeCyclic(edge), filterBackEdges = edgeCyclic, sourceVertexName = edge.getSourceVertexName(), targetVertexName = edge.getTargetVertexName(), sourceVertex = this.getVertexByVertexName(sourceVertexName), targetVertex = this.getVertexByVertexName(targetVertexName);
        sourceVertex.removeImmediateSuccessorVertex(targetVertex);
        targetVertex.removeImmediatePredecessorVertex(sourceVertex);
        if (removeStrandedVertexes) {
            const filterBackEdges = false, sourceVertexStranded = sourceVertex.isStranded(), targetVertexStranded = targetVertex.isStranded();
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
        edges.forEach((edge)=>{
            this.removeEdge(edge, removeStrandedVertexes);
        });
    }
    removeAllEdgesAndVertexes() {
        this.vertexMap = {};
    }
    addEdgeBySourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName) {
        const edge = _edge.default.fromSourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName);
        this.addEdge(edge);
    }
    reorderVertexesBySourceVertexAndTargetVertex(sourceVertex, targetVertex) {
        const sourceVertexForwardsReachable = targetVertex.isVertexForwardsReachable(sourceVertex);
        if (sourceVertexForwardsReachable) {
            return;
        }
        const forwardsReachableVertexes = targetVertex.retrieveForwardsReachableVertexes(), backwardsReachableVertexes = sourceVertex.retrieveBackwardsReachableVertexes();
        (0, _vertex1.orderVertexes)(backwardsReachableVertexes);
        (0, _vertex1.orderVertexes)(forwardsReachableVertexes);
        const reachableVertexes = [
            ...backwardsReachableVertexes,
            ...forwardsReachableVertexes
        ], reachableIndexes = (0, _index.indexesFromVertexes)(reachableVertexes);
        (0, _index.orderIndexes)(reachableIndexes);
        reachableVertexes.forEach((reachableVertex, index)=>{
            const reachableIndex = reachableIndexes[index];
            index = reachableIndex; ///
            reachableVertex.setIndex(index);
        });
    }
    isEdgeCyclic(edge) {
        const sourceVertexName = edge.getSourceVertexName(), targetVertexName = edge.getTargetVertexName(), sourceVertex = this.getVertexByVertexName(sourceVertexName), targetVertex = this.getVertexByVertexName(targetVertexName), sourceVertexReachable = targetVertex.isVertexReachable(sourceVertex), edgeCyclic = sourceVertexReachable; ///
        return edgeCyclic;
    }
    filterBackEdges() {
        const backEdges = this.getBackEdges(), edges = backEdges; ///
        edges.forEach((edge)=>{
            const sourceVertexName = edge.getSourceVertexName(), targetVertexName = edge.getTargetVertexName(), sourceVertex = this.getVertexByVertexName(sourceVertexName), targetVertex = this.getVertexByVertexName(targetVertexName), sourceVertexForwardsReachable = targetVertex.isVertexForwardsReachable(sourceVertex);
            if (!sourceVertexForwardsReachable) {
                this.reorderVertexesBySourceVertexAndTargetVertex(sourceVertex, targetVertex);
            }
        });
    }
    findStrandedVertexes() {
        const vertexes = this.getVertexes(), strandedVertexes = find(vertexes, (vertex)=>{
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
    removeStrandedVertexes() {
        const strandedVertexes = this.findStrandedVertexes(), strandedVertexNames = strandedVertexes.map((strandedVertex)=>{
            const strandedVertexName = strandedVertex.getName();
            this.removeVertexByVertexName(strandedVertexName);
            return strandedVertexName;
        });
        return strandedVertexNames;
    }
    static fromNothing() {
        const vertexMap = {}, directedGraph = new DirectedGraph(vertexMap);
        return directedGraph;
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL3NyYy9kaXJlY3RlZEdyYXBoLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBhcnJheVV0aWxpdGllcyB9IGZyb20gXCJuZWNlc3NhcnlcIjtcblxuaW1wb3J0IEVkZ2UgZnJvbSBcIi4vZWRnZVwiO1xuaW1wb3J0IEN5Y2xlIGZyb20gXCIuL2N5Y2xlXCI7XG5pbXBvcnQgVmVydGV4IGZyb20gXCIuL3ZlcnRleFwiO1xuXG5pbXBvcnQgeyBvcmRlckluZGV4ZXMsIGluZGV4ZXNGcm9tVmVydGV4ZXMgfSBmcm9tIFwiLi91dGlsaXRpZXMvaW5kZXhcIjtcbmltcG9ydCB7IG9yZGVyVmVydGV4ZXMsIHZlcnRleE5hbWVzRnJvbVZlcnRleGVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL3ZlcnRleFwiO1xuXG5jb25zdCB7IGZpbmQsIGZpcnN0IH0gPSBhcnJheVV0aWxpdGllcztcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRGlyZWN0ZWRHcmFwaCB7XG4gIGNvbnN0cnVjdG9yKHZlcnRleE1hcCkge1xuICAgIHRoaXMudmVydGV4TWFwID0gdmVydGV4TWFwO1xuICB9XG5cbiAgZ2V0VmVydGV4TWFwKCkge1xuICAgIHJldHVybiB0aGlzLnZlcnRleE1hcDtcbiAgfVxuXG4gIGdldFZlcnRleGVzKCkge1xuICAgIGNvbnN0IHZlcnRleE1hcFZhbHVlcyA9IE9iamVjdC52YWx1ZXModGhpcy52ZXJ0ZXhNYXApLFxuICAgICAgICAgIHZlcnRleGVzID0gdmVydGV4TWFwVmFsdWVzOyAvLy9cblxuICAgIHJldHVybiB2ZXJ0ZXhlcztcbiAgfVxuXG4gIGdldFZlcnRleE5hbWVzKCkge1xuICAgIGNvbnN0IHZlcnRleE1hcEtleXMgPSBPYmplY3Qua2V5cyh0aGlzLnZlcnRleE1hcCksXG4gICAgICAgICAgdmVydGV4TmFtZXMgPSB2ZXJ0ZXhNYXBLZXlzOyAgLy8vXG5cbiAgICByZXR1cm4gdmVydGV4TmFtZXM7XG4gIH1cblxuICBnZXRPcmRlcmVkVmVydGV4TmFtZXMoKSB7XG4gICAgY29uc3QgdmVydGV4ZXMgPSB0aGlzLmdldFZlcnRleGVzKCk7XG5cbiAgICBvcmRlclZlcnRleGVzKHZlcnRleGVzKTtcblxuICAgIGNvbnN0IG9yZGVyZWRWZXJ0ZXhlcyA9IHZlcnRleGVzLCAvLy9cbiAgICAgICAgICBvcmRlcmVkVmVydGV4TmFtZXMgPSB2ZXJ0ZXhOYW1lc0Zyb21WZXJ0ZXhlcyhvcmRlcmVkVmVydGV4ZXMpO1xuXG4gICAgcmV0dXJuIG9yZGVyZWRWZXJ0ZXhOYW1lcztcbiAgfVxuXG4gIGdldFZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lKSB7XG4gICAgY29uc3QgdmVydGV4UHJlc2VudCA9IHRoaXMuaXNWZXJ0ZXhQcmVzZW50QnlWZXJ0ZXhOYW1lKHZlcnRleE5hbWUpLFxuICAgICAgICAgIHZlcnRleCA9IHZlcnRleFByZXNlbnQgP1xuICAgICAgICAgICAgICAgICAgICAgdGhpcy52ZXJ0ZXhNYXBbdmVydGV4TmFtZV0gOlxuICAgICAgICAgICAgICAgICAgICAgICBudWxsO1xuXG4gICAgcmV0dXJuIHZlcnRleDtcbiAgfVxuXG4gIGdldEVkZ2VzQnlTb3VyY2VWZXJ0ZXhOYW1lKHNvdXJjZVZlcnRleE5hbWUpIHtcbiAgICBjb25zdCBlZGdlcyA9IFtdLFxuICAgICAgICAgIHNvdXJjZVZlcnRleCA9IHRoaXMuZ2V0VmVydGV4QnlWZXJ0ZXhOYW1lKHNvdXJjZVZlcnRleE5hbWUpO1xuXG4gICAgaWYgKHNvdXJjZVZlcnRleCAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4ZXMgPSBzb3VyY2VWZXJ0ZXguZ2V0SW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4ZXMoKSxcbiAgICAgICAgICAgIHRhcmdldFZlcnRleGVzID0gaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4ZXM7ICAvLy9cblxuICAgICAgdGFyZ2V0VmVydGV4ZXMuZm9yRWFjaCgodGFyZ2V0VmVydGV4KSA9PiB7XG4gICAgICAgIGNvbnN0IGVkZ2UgPSBFZGdlLmZyb21Tb3VyY2VWZXJ0ZXhBbmRUYXJnZXRWZXJ0ZXgoc291cmNlVmVydGV4LCB0YXJnZXRWZXJ0ZXgpO1xuXG4gICAgICAgIGVkZ2VzLnB1c2goZWRnZSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICByZXR1cm4gZWRnZXM7XG4gIH1cblxuICBnZXRFZGdlc0J5VGFyZ2V0VmVydGV4TmFtZSh0YXJnZXRWZXJ0ZXhOYW1lKSB7XG4gICAgY29uc3QgZWRnZXMgPSBbXSxcbiAgICAgICAgICB0YXJnZXRWZXJ0ZXggPSB0aGlzLmdldFZlcnRleEJ5VmVydGV4TmFtZSh0YXJnZXRWZXJ0ZXhOYW1lKTtcblxuICAgIGlmICh0YXJnZXRWZXJ0ZXggIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IGltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4ZXMgPSB0YXJnZXRWZXJ0ZXguZ2V0SW1tZWRpYXRlUHJlZGVjZXNzb3JWZXJ0ZXhlcygpLFxuICAgICAgICAgICAgc291cmNlVmVydGV4ZXMgPSBpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleGVzOyAgLy8vXG5cbiAgICAgIHNvdXJjZVZlcnRleGVzLmZvckVhY2goKHNvdXJjZVZlcnRleCkgPT4ge1xuICAgICAgICBjb25zdCBlZGdlID0gRWRnZS5mcm9tU291cmNlVmVydGV4QW5kVGFyZ2V0VmVydGV4KHNvdXJjZVZlcnRleCwgdGFyZ2V0VmVydGV4KTtcblxuICAgICAgICBlZGdlcy5wdXNoKGVkZ2UpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGVkZ2VzO1xuICB9XG5cbiAgYXJlQ3ljbGVzUHJlc2VudCgpIHtcbiAgICBjb25zdCB2ZXJ0ZXhlcyA9IHRoaXMuZ2V0VmVydGV4ZXMoKSxcbiAgICAgICAgICBjeWNsZXNQcmVzZW50ID0gdmVydGV4ZXMuc29tZSgodmVydGV4KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBzb3VyY2VWZXJ0ZXggPSB2ZXJ0ZXgsICAvLy9cbiAgICAgICAgICAgICAgICAgIHNvdXJjZVZlcnRleEluZGV4ID0gc291cmNlVmVydGV4LmdldEluZGV4KCksXG4gICAgICAgICAgICAgICAgICBjeWNsaWNFZGdlUHJlc2VudCA9IHZlcnRleC5zb21lSW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4KChpbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgdGFyZ2V0VmVydGV4ID0gaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4LCAgLy8vXG4gICAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldFZlcnRleEluZGV4ID0gdGFyZ2V0VmVydGV4LmdldEluZGV4KCk7XG5cbiAgICAgICAgICAgICAgICAgICAgaWYgKHRhcmdldFZlcnRleEluZGV4IDwgc291cmNlVmVydGV4SW5kZXgpIHtcbiAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIGlmIChjeWNsaWNFZGdlUHJlc2VudCkge1xuICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcblxuICAgIHJldHVybiBjeWNsZXNQcmVzZW50O1xuICB9XG5cbiAgZ2V0Rmlyc3RDeWNsZSgpIHtcbiAgICBsZXQgZmlyc3RDeWNsZSA9IG51bGw7XG5cbiAgICBjb25zdCBjeWNsZXNQcmVzZW50ID0gdGhpcy5hcmVDeWNsZXNQcmVzZW50KCk7XG5cbiAgICBpZiAoY3ljbGVzUHJlc2VudCkge1xuICAgICAgY29uc3QgYmFja0VkZ2VzID0gdGhpcy5nZXRCYWNrRWRnZXMoKSxcbiAgICAgICAgICAgIGZpcnN0QmFja0VkZ2UgPSBmaXJzdChiYWNrRWRnZXMpLFxuICAgICAgICAgICAgZGlyZWN0ZWRHcmFwaCA9IHRoaXMsIC8vL1xuICAgICAgICAgICAgYmFja0VkZ2UgPSBmaXJzdEJhY2tFZGdlLCAvLy9cbiAgICAgICAgICAgIGN5Y2xlID0gQ3ljbGUuZnJvbUJhY2tFZGdlQW5kRGlyZWN0ZWRHcmFwaChiYWNrRWRnZSwgZGlyZWN0ZWRHcmFwaCk7XG5cbiAgICAgIGZpcnN0Q3ljbGUgPSBjeWNsZTsgLy8vXG4gICAgfVxuXG4gICAgcmV0dXJuIGZpcnN0Q3ljbGU7XG4gIH1cblxuICBnZXRCYWNrRWRnZXMoKSB7XG4gICAgY29uc3QgYmFja0VkZ2VzID0gW10sXG4gICAgICAgICAgdmVydGV4ZXMgPSB0aGlzLmdldFZlcnRleGVzKCk7XG5cbiAgICB2ZXJ0ZXhlcy5mb3JFYWNoKCh2ZXJ0ZXgpID0+IHtcbiAgICAgIGNvbnN0IHNvdXJjZVZlcnRleCA9IHZlcnRleCwgIC8vL1xuICAgICAgICAgICAgc291cmNlVmVydGV4SW5kZXggPSBzb3VyY2VWZXJ0ZXguZ2V0SW5kZXgoKTtcblxuICAgICAgdmVydGV4LmZvckVhY2hJbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgoKGltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleCkgPT4ge1xuICAgICAgICBjb25zdCB0YXJnZXRWZXJ0ZXggPSBpbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgsICAvLy9cbiAgICAgICAgICAgICAgdGFyZ2V0VmVydGV4SW5kZXggPSB0YXJnZXRWZXJ0ZXguZ2V0SW5kZXgoKTtcblxuICAgICAgICBpZiAodGFyZ2V0VmVydGV4SW5kZXggPCBzb3VyY2VWZXJ0ZXhJbmRleCkge1xuICAgICAgICAgIGNvbnN0IGVkZ2UgPSBFZGdlLmZyb21Tb3VyY2VWZXJ0ZXhBbmRUYXJnZXRWZXJ0ZXgoc291cmNlVmVydGV4LCB0YXJnZXRWZXJ0ZXgpLFxuICAgICAgICAgICAgICAgIGJhY2tFZGdlID0gZWRnZTsgIC8vL1xuXG4gICAgICAgICAgYmFja0VkZ2VzLnB1c2goYmFja0VkZ2UpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHJldHVybiBiYWNrRWRnZXM7XG4gIH1cblxuICBpc0VkZ2VQcmVzZW50KGVkZ2UpIHtcbiAgICBsZXQgZWRnZVByZXNlbnQgPSBmYWxzZTtcblxuICAgIGNvbnN0IHNvdXJjZVZlcnRleE5hbWUgPSBlZGdlLmdldFNvdXJjZVZlcnRleE5hbWUoKSxcbiAgICAgICAgICB0YXJnZXRWZXJ0ZXhOYW1lID0gZWRnZS5nZXRUYXJnZXRWZXJ0ZXhOYW1lKCksXG4gICAgICAgICAgc291cmNlVmVydGV4ID0gdGhpcy5nZXRWZXJ0ZXhCeVZlcnRleE5hbWUoc291cmNlVmVydGV4TmFtZSksXG4gICAgICAgICAgdGFyZ2V0VmVydGV4ID0gdGhpcy5nZXRWZXJ0ZXhCeVZlcnRleE5hbWUodGFyZ2V0VmVydGV4TmFtZSk7XG5cbiAgICBpZiAoKHRhcmdldFZlcnRleCAhPT0gbnVsbCkgJiYgKHNvdXJjZVZlcnRleCAhPT0gbnVsbCkpIHtcbiAgICAgIGVkZ2VQcmVzZW50ID0gc291cmNlVmVydGV4LmlzRWRnZVByZXNlbnRCeVRhcmdldFZlcnRleCh0YXJnZXRWZXJ0ZXgpO1xuICAgIH1cblxuICAgIHJldHVybiBlZGdlUHJlc2VudDtcbiAgfVxuXG4gIGlzVmVydGV4UHJlc2VudEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lKSB7XG4gICAgY29uc3QgdmVydGV4TmFtZXMgPSB0aGlzLmdldFZlcnRleE5hbWVzKCksXG4gICAgICAgICAgdmVydGV4TmFtZXNJbmNsdWRlc1ZlcnRleE5hbWUgPSB2ZXJ0ZXhOYW1lcy5pbmNsdWRlcyh2ZXJ0ZXhOYW1lKSxcbiAgICAgICAgICB2ZXJ0ZXhQcmVzZW50ID0gdmVydGV4TmFtZXNJbmNsdWRlc1ZlcnRleE5hbWU7ICAvLy9cblxuICAgIHJldHVybiB2ZXJ0ZXhQcmVzZW50O1xuICB9XG5cbiAgZ2V0SW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4TmFtZXNCeVZlcnRleE5hbWUodmVydGV4TmFtZSkge1xuICAgIGNvbnN0IHZlcnRleCA9IHRoaXMuZ2V0VmVydGV4QnlWZXJ0ZXhOYW1lKHZlcnRleE5hbWUpLFxuICAgICAgICAgIGltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleE5hbWVzID0gdmVydGV4LmdldEltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleE5hbWVzKCk7XG5cbiAgICByZXR1cm4gaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4TmFtZXM7XG4gIH1cblxuICBnZXRJbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleE5hbWVzQnlWZXJ0ZXhOYW1lKHZlcnRleE5hbWUpIHtcbiAgICBjb25zdCB2ZXJ0ZXggPSB0aGlzLmdldFZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lKSxcbiAgICAgICAgICBpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleE5hbWVzID0gdmVydGV4LmdldEltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4TmFtZXMoKTtcblxuICAgIHJldHVybiBpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleE5hbWVzO1xuICB9XG5cbiAgaXNFZGdlUHJlc2VudEJ5U291cmNlVmVydGV4TmFtZUFuZFRhcmdldFZlcnRleE5hbWUoc291cmNlVmVydGV4TmFtZSwgdGFyZ2V0VmVydGV4TmFtZSkge1xuICAgIGNvbnN0IGVkZ2UgPSBFZGdlLmZyb21Tb3VyY2VWZXJ0ZXhOYW1lQW5kVGFyZ2V0VmVydGV4TmFtZShzb3VyY2VWZXJ0ZXhOYW1lLCB0YXJnZXRWZXJ0ZXhOYW1lKSxcbiAgICAgICAgICBlZGdlUHJlc2VudCA9IHRoaXMuaXNFZGdlUHJlc2VudChlZGdlKTtcblxuICAgIHJldHVybiBlZGdlUHJlc2VudDtcbiAgfVxuXG4gIGFkZFZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lKSB7XG4gICAgY29uc3QgdmVydGV4UHJlc2VudCA9IHRoaXMuaXNWZXJ0ZXhQcmVzZW50QnlWZXJ0ZXhOYW1lKHZlcnRleE5hbWUpO1xuXG4gICAgaWYgKCF2ZXJ0ZXhQcmVzZW50KSB7XG4gICAgICBjb25zdCB2ZXJ0ZXhOYW1lcyA9IHRoaXMuZ2V0VmVydGV4TmFtZXMoKSxcbiAgICAgICAgICAgIHZlcnRleE5hbWVzTGVuZ3RoID0gdmVydGV4TmFtZXMubGVuZ3RoLFxuICAgICAgICAgICAgbmFtZSA9IHZlcnRleE5hbWUsICAvLy9cbiAgICAgICAgICAgIGluZGV4ID0gdmVydGV4TmFtZXNMZW5ndGgsIC8vL1xuICAgICAgICAgICAgdmVydGV4ID0gVmVydGV4LmZyb21OYW1lQW5kSW5kZXgobmFtZSwgaW5kZXgpO1xuXG4gICAgICB0aGlzLnNldFZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lLCB2ZXJ0ZXgpO1xuICAgIH1cblxuICAgIGNvbnN0IHZlcnRleCA9IHRoaXMuZ2V0VmVydGV4QnlWZXJ0ZXhOYW1lKHZlcnRleE5hbWUpO1xuXG4gICAgcmV0dXJuIHZlcnRleDtcbiAgfVxuXG4gIHJlbW92ZVZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lLCBmaWx0ZXJCYWNrRWRnZXMgPSB0cnVlKSB7XG4gICAgY29uc3QgdmVydGV4UHJlc2VudCA9IHRoaXMuaXNWZXJ0ZXhQcmVzZW50QnlWZXJ0ZXhOYW1lKHZlcnRleE5hbWUpO1xuXG4gICAgaWYgKCF2ZXJ0ZXhQcmVzZW50KSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgdmVydGV4ID0gdGhpcy5nZXRWZXJ0ZXhCeVZlcnRleE5hbWUodmVydGV4TmFtZSk7XG5cbiAgICB2ZXJ0ZXguZm9yRWFjaEltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleCgoaW1tZWRpYXRlU3VjY2Vzc1ZlcnRleCkgPT4ge1xuICAgICAgY29uc3QgaW1tZWRpYXRlUHJlZGVjZXNzb3JWZXJ0ZXggPSB2ZXJ0ZXg7ICAvLy9cblxuICAgICAgaW1tZWRpYXRlU3VjY2Vzc1ZlcnRleC5yZW1vdmVJbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleChpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleCk7XG4gICAgfSk7XG5cbiAgICB2ZXJ0ZXguZm9yRWFjaEltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4KChpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleCkgPT4ge1xuICAgICAgY29uc3QgaW1tZWRpYXRlU3VjY2Vzc1ZlcnRleCA9IHZlcnRleDsgIC8vL1xuXG4gICAgICBpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleC5yZW1vdmVJbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgoaW1tZWRpYXRlU3VjY2Vzc1ZlcnRleCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmRlbGV0ZVZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lKTtcblxuICAgIGNvbnN0IHZlcnRleGVzID0gdGhpcy5nZXRWZXJ0ZXhlcygpLFxuICAgICAgICAgIGRlbGV0ZWRWZXJ0ZXggPSB2ZXJ0ZXgsIC8vL1xuICAgICAgICAgIGRlbGV0ZWRWZXJ0ZXhJbmRleCA9IGRlbGV0ZWRWZXJ0ZXguZ2V0SW5kZXgoKTtcblxuICAgIHZlcnRleGVzLmZvckVhY2goKHZlcnRleCkgPT4ge1xuICAgICAgY29uc3QgdmVydGV4SW5kZXggPSB2ZXJ0ZXguZ2V0SW5kZXgoKTtcblxuICAgICAgaWYgKHZlcnRleEluZGV4ID4gZGVsZXRlZFZlcnRleEluZGV4KSB7XG4gICAgICAgIHZlcnRleC5kZWNyZW1lbnRJbmRleCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKGZpbHRlckJhY2tFZGdlcykge1xuICAgICAgdGhpcy5maWx0ZXJCYWNrRWRnZXMoKTtcbiAgICB9XG4gIH1cblxuICBhZGRWZXJ0ZXhlc0J5VmVydGV4TmFtZXModmVydGV4TmFtZXMpIHtcbiAgICB2ZXJ0ZXhOYW1lcy5mb3JFYWNoKCh2ZXJ0ZXhOYW1lKSA9PiB7XG4gICAgICB0aGlzLmFkZFZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lKTtcbiAgICB9KTtcbiAgfVxuXG4gIHJlbW92ZVZlcnRleGVzQnlWZXJ0ZXhOYW1lcyh2ZXJ0ZXhOYW1lcywgZmlsdGVyQmFja0VkZ2VzID0gdHJ1ZSkge1xuICAgIHZlcnRleE5hbWVzLmZvckVhY2goKHZlcnRleE5hbWUpID0+IHtcbiAgICAgIGNvbnN0IGZpbHRlckJhY2tFZGdlcyA9IGZhbHNlO1xuXG4gICAgICB0aGlzLnJlbW92ZVZlcnRleEJ5VmVydGV4TmFtZSh2ZXJ0ZXhOYW1lLCBmaWx0ZXJCYWNrRWRnZXMpO1xuICAgIH0pO1xuXG4gICAgaWYgKGZpbHRlckJhY2tFZGdlcykge1xuICAgICAgdGhpcy5maWx0ZXJCYWNrRWRnZXMoKTtcbiAgICB9XG4gIH1cblxuICBhZGRFZGdlKGVkZ2UpIHtcbiAgICBjb25zdCBzb3VyY2VWZXJ0ZXhOYW1lID0gZWRnZS5nZXRTb3VyY2VWZXJ0ZXhOYW1lKCksXG4gICAgICAgICAgdGFyZ2V0VmVydGV4TmFtZSA9IGVkZ2UuZ2V0VGFyZ2V0VmVydGV4TmFtZSgpO1xuXG4gICAgaWYgKHNvdXJjZVZlcnRleE5hbWUgPT09IHRhcmdldFZlcnRleE5hbWUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBzb3VyY2VWZXJ0ZXggPSB0aGlzLmFkZFZlcnRleEJ5VmVydGV4TmFtZShzb3VyY2VWZXJ0ZXhOYW1lKSxcbiAgICAgICAgICB0YXJnZXRWZXJ0ZXggPSB0aGlzLmFkZFZlcnRleEJ5VmVydGV4TmFtZSh0YXJnZXRWZXJ0ZXhOYW1lKSxcbiAgICAgICAgICBlZGdlUHJlc2VudCA9IHNvdXJjZVZlcnRleC5pc0VkZ2VQcmVzZW50QnlUYXJnZXRWZXJ0ZXgodGFyZ2V0VmVydGV4KTtcblxuICAgIGlmIChlZGdlUHJlc2VudCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHNvdXJjZVZlcnRleEluZGV4ID0gc291cmNlVmVydGV4LmdldEluZGV4KCksXG4gICAgICAgICAgdGFyZ2V0VmVydGV4SW5kZXggPSB0YXJnZXRWZXJ0ZXguZ2V0SW5kZXgoKTtcblxuICAgIGlmIChzb3VyY2VWZXJ0ZXhJbmRleCA+IHRhcmdldFZlcnRleEluZGV4KSB7XG4gICAgICB0aGlzLnJlb3JkZXJWZXJ0ZXhlc0J5U291cmNlVmVydGV4QW5kVGFyZ2V0VmVydGV4KHNvdXJjZVZlcnRleCwgdGFyZ2V0VmVydGV4KTtcbiAgICB9XG5cbiAgICBjb25zdCBpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleCA9IHNvdXJjZVZlcnRleCwgLy8vXG4gICAgICAgICAgaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4ID0gdGFyZ2V0VmVydGV4OyAvLy9cblxuICAgIGltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4LmFkZEltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleChpbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgpO1xuXG4gICAgaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4LmFkZEltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4KGltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4KTtcbiAgfVxuXG4gIGFkZEVkZ2VzKGVkZ2VzKSB7XG4gICAgZWRnZXMuZm9yRWFjaCgoZWRnZSkgPT4ge1xuICAgICAgdGhpcy5hZGRFZGdlKGVkZ2UpO1xuICAgIH0pO1xuICB9XG5cbiAgcmVtb3ZlRWRnZShlZGdlLCByZW1vdmVTdHJhbmRlZFZlcnRleGVzID0gZmFsc2UpIHtcbiAgICBjb25zdCBlZGdlUHJlc2VudCA9IHRoaXMuaXNFZGdlUHJlc2VudChlZGdlKTtcblxuICAgIGlmICghZWRnZVByZXNlbnQpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBlZGdlQ3ljbGljID0gdGhpcy5pc0VkZ2VDeWNsaWMoZWRnZSksXG4gICAgICAgICAgZmlsdGVyQmFja0VkZ2VzID0gZWRnZUN5Y2xpYywgLy8vXG4gICAgICAgICAgc291cmNlVmVydGV4TmFtZSA9IGVkZ2UuZ2V0U291cmNlVmVydGV4TmFtZSgpLFxuICAgICAgICAgIHRhcmdldFZlcnRleE5hbWUgPSBlZGdlLmdldFRhcmdldFZlcnRleE5hbWUoKSxcbiAgICAgICAgICBzb3VyY2VWZXJ0ZXggPSB0aGlzLmdldFZlcnRleEJ5VmVydGV4TmFtZShzb3VyY2VWZXJ0ZXhOYW1lKSxcbiAgICAgICAgICB0YXJnZXRWZXJ0ZXggPSB0aGlzLmdldFZlcnRleEJ5VmVydGV4TmFtZSh0YXJnZXRWZXJ0ZXhOYW1lKTtcblxuICAgIHNvdXJjZVZlcnRleC5yZW1vdmVJbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgodGFyZ2V0VmVydGV4KTtcblxuICAgIHRhcmdldFZlcnRleC5yZW1vdmVJbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleChzb3VyY2VWZXJ0ZXgpO1xuXG4gICAgaWYgKHJlbW92ZVN0cmFuZGVkVmVydGV4ZXMpIHtcbiAgICAgIGNvbnN0IGZpbHRlckJhY2tFZGdlcyA9IGZhbHNlLFxuICAgICAgICAgICAgc291cmNlVmVydGV4U3RyYW5kZWQgPSBzb3VyY2VWZXJ0ZXguaXNTdHJhbmRlZCgpLFxuICAgICAgICAgICAgdGFyZ2V0VmVydGV4U3RyYW5kZWQgPSB0YXJnZXRWZXJ0ZXguaXNTdHJhbmRlZCgpO1xuXG4gICAgICBpZiAoc291cmNlVmVydGV4U3RyYW5kZWQpIHtcbiAgICAgICAgdGhpcy5yZW1vdmVWZXJ0ZXhCeVZlcnRleE5hbWUoc291cmNlVmVydGV4TmFtZSwgZmlsdGVyQmFja0VkZ2VzKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHRhcmdldFZlcnRleFN0cmFuZGVkKSB7XG4gICAgICAgIHRoaXMucmVtb3ZlVmVydGV4QnlWZXJ0ZXhOYW1lKHRhcmdldFZlcnRleE5hbWUsIGZpbHRlckJhY2tFZGdlcyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGZpbHRlckJhY2tFZGdlcykge1xuICAgICAgdGhpcy5maWx0ZXJCYWNrRWRnZXMoKTtcbiAgICB9XG4gIH1cblxuICByZW1vdmVFZGdlcyhlZGdlcywgcmVtb3ZlU3RyYW5kZWRWZXJ0ZXhlcyA9IGZhbHNlKSB7XG4gICAgZWRnZXMuZm9yRWFjaCgoZWRnZSkgPT4ge1xuICAgICAgdGhpcy5yZW1vdmVFZGdlKGVkZ2UsIHJlbW92ZVN0cmFuZGVkVmVydGV4ZXMpO1xuICAgIH0pO1xuICB9XG5cbiAgcmVtb3ZlQWxsRWRnZXNBbmRWZXJ0ZXhlcygpIHtcbiAgICB0aGlzLnZlcnRleE1hcCA9IHt9O1xuICB9XG5cbiAgYWRkRWRnZUJ5U291cmNlVmVydGV4TmFtZUFuZFRhcmdldFZlcnRleE5hbWUoc291cmNlVmVydGV4TmFtZSwgdGFyZ2V0VmVydGV4TmFtZSkge1xuICAgIGNvbnN0IGVkZ2UgPSBFZGdlLmZyb21Tb3VyY2VWZXJ0ZXhOYW1lQW5kVGFyZ2V0VmVydGV4TmFtZShzb3VyY2VWZXJ0ZXhOYW1lLCB0YXJnZXRWZXJ0ZXhOYW1lKTtcblxuICAgIHRoaXMuYWRkRWRnZShlZGdlKTtcbiAgfVxuXG4gIHJlb3JkZXJWZXJ0ZXhlc0J5U291cmNlVmVydGV4QW5kVGFyZ2V0VmVydGV4KHNvdXJjZVZlcnRleCwgdGFyZ2V0VmVydGV4KSB7XG4gICAgY29uc3Qgc291cmNlVmVydGV4Rm9yd2FyZHNSZWFjaGFibGUgPSB0YXJnZXRWZXJ0ZXguaXNWZXJ0ZXhGb3J3YXJkc1JlYWNoYWJsZShzb3VyY2VWZXJ0ZXgpO1xuXG4gICAgaWYgKHNvdXJjZVZlcnRleEZvcndhcmRzUmVhY2hhYmxlKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZm9yd2FyZHNSZWFjaGFibGVWZXJ0ZXhlcyA9IHRhcmdldFZlcnRleC5yZXRyaWV2ZUZvcndhcmRzUmVhY2hhYmxlVmVydGV4ZXMoKSxcbiAgICAgICAgICBiYWNrd2FyZHNSZWFjaGFibGVWZXJ0ZXhlcyA9IHNvdXJjZVZlcnRleC5yZXRyaWV2ZUJhY2t3YXJkc1JlYWNoYWJsZVZlcnRleGVzKCk7XG5cbiAgICBvcmRlclZlcnRleGVzKGJhY2t3YXJkc1JlYWNoYWJsZVZlcnRleGVzKTtcblxuICAgIG9yZGVyVmVydGV4ZXMoZm9yd2FyZHNSZWFjaGFibGVWZXJ0ZXhlcyk7XG5cbiAgICBjb25zdCByZWFjaGFibGVWZXJ0ZXhlcyA9IFtcbiAgICAgICAgICAgIC4uLmJhY2t3YXJkc1JlYWNoYWJsZVZlcnRleGVzLFxuICAgICAgICAgICAgLi4uZm9yd2FyZHNSZWFjaGFibGVWZXJ0ZXhlc1xuICAgICAgICAgIF0sXG4gICAgICAgICAgcmVhY2hhYmxlSW5kZXhlcyA9IGluZGV4ZXNGcm9tVmVydGV4ZXMocmVhY2hhYmxlVmVydGV4ZXMpO1xuXG4gICAgb3JkZXJJbmRleGVzKHJlYWNoYWJsZUluZGV4ZXMpO1xuXG4gICAgcmVhY2hhYmxlVmVydGV4ZXMuZm9yRWFjaCgocmVhY2hhYmxlVmVydGV4LCBpbmRleCkgPT4ge1xuICAgICAgY29uc3QgcmVhY2hhYmxlSW5kZXggPSByZWFjaGFibGVJbmRleGVzW2luZGV4XTtcblxuICAgICAgaW5kZXggPSByZWFjaGFibGVJbmRleDsgLy8vXG5cbiAgICAgIHJlYWNoYWJsZVZlcnRleC5zZXRJbmRleChpbmRleCk7XG4gICAgfSk7XG4gIH1cblxuICBpc0VkZ2VDeWNsaWMoZWRnZSkge1xuICAgIGNvbnN0IHNvdXJjZVZlcnRleE5hbWUgPSBlZGdlLmdldFNvdXJjZVZlcnRleE5hbWUoKSxcbiAgICAgICAgICB0YXJnZXRWZXJ0ZXhOYW1lID0gZWRnZS5nZXRUYXJnZXRWZXJ0ZXhOYW1lKCksXG4gICAgICAgICAgc291cmNlVmVydGV4ID0gdGhpcy5nZXRWZXJ0ZXhCeVZlcnRleE5hbWUoc291cmNlVmVydGV4TmFtZSksXG4gICAgICAgICAgdGFyZ2V0VmVydGV4ID0gdGhpcy5nZXRWZXJ0ZXhCeVZlcnRleE5hbWUodGFyZ2V0VmVydGV4TmFtZSksXG4gICAgICAgICAgc291cmNlVmVydGV4UmVhY2hhYmxlID0gdGFyZ2V0VmVydGV4LmlzVmVydGV4UmVhY2hhYmxlKHNvdXJjZVZlcnRleCksXG4gICAgICAgICAgZWRnZUN5Y2xpYyA9IHNvdXJjZVZlcnRleFJlYWNoYWJsZTsgLy8vXG5cbiAgICByZXR1cm4gZWRnZUN5Y2xpYztcbiAgfVxuXG4gIGZpbHRlckJhY2tFZGdlcygpIHtcbiAgICBjb25zdCBiYWNrRWRnZXMgPSB0aGlzLmdldEJhY2tFZGdlcygpLFxuICAgICAgICAgIGVkZ2VzID0gYmFja0VkZ2VzOyAgLy8vXG5cbiAgICBlZGdlcy5mb3JFYWNoKChlZGdlKSA9PiB7XG4gICAgICBjb25zdCBzb3VyY2VWZXJ0ZXhOYW1lID0gZWRnZS5nZXRTb3VyY2VWZXJ0ZXhOYW1lKCksXG4gICAgICAgICAgICB0YXJnZXRWZXJ0ZXhOYW1lID0gZWRnZS5nZXRUYXJnZXRWZXJ0ZXhOYW1lKCksXG4gICAgICAgICAgICBzb3VyY2VWZXJ0ZXggPSB0aGlzLmdldFZlcnRleEJ5VmVydGV4TmFtZShzb3VyY2VWZXJ0ZXhOYW1lKSxcbiAgICAgICAgICAgIHRhcmdldFZlcnRleCA9IHRoaXMuZ2V0VmVydGV4QnlWZXJ0ZXhOYW1lKHRhcmdldFZlcnRleE5hbWUpLFxuICAgICAgICAgICAgc291cmNlVmVydGV4Rm9yd2FyZHNSZWFjaGFibGUgPSB0YXJnZXRWZXJ0ZXguaXNWZXJ0ZXhGb3J3YXJkc1JlYWNoYWJsZShzb3VyY2VWZXJ0ZXgpO1xuXG4gICAgICBpZiAoIXNvdXJjZVZlcnRleEZvcndhcmRzUmVhY2hhYmxlKSB7XG4gICAgICAgIHRoaXMucmVvcmRlclZlcnRleGVzQnlTb3VyY2VWZXJ0ZXhBbmRUYXJnZXRWZXJ0ZXgoc291cmNlVmVydGV4LCB0YXJnZXRWZXJ0ZXgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZmluZFN0cmFuZGVkVmVydGV4ZXMoKSB7XG4gICAgY29uc3QgdmVydGV4ZXMgPSB0aGlzLmdldFZlcnRleGVzKCksXG4gICAgICAgICAgc3RyYW5kZWRWZXJ0ZXhlcyA9IGZpbmQodmVydGV4ZXMsICh2ZXJ0ZXgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHZlcnRleFN0cmFuZGVkID0gdmVydGV4LmlzU3RyYW5kZWQoKTtcblxuICAgICAgICAgICAgaWYgKHZlcnRleFN0cmFuZGVkKSB7XG4gICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuXG4gICAgcmV0dXJuIHN0cmFuZGVkVmVydGV4ZXM7XG4gIH1cblxuICBzZXRWZXJ0ZXhCeVZlcnRleE5hbWUodmVydGV4TmFtZSwgdmVydGV4KSB7XG4gICAgdGhpcy52ZXJ0ZXhNYXBbdmVydGV4TmFtZV0gPSB2ZXJ0ZXg7XG4gIH1cblxuICBkZWxldGVWZXJ0ZXhCeVZlcnRleE5hbWUodmVydGV4TmFtZSkge1xuICAgIGRlbGV0ZSB0aGlzLnZlcnRleE1hcFt2ZXJ0ZXhOYW1lXTtcbiAgfVxuXG4gIHJlbW92ZVN0cmFuZGVkVmVydGV4ZXMoKSB7XG4gICAgY29uc3Qgc3RyYW5kZWRWZXJ0ZXhlcyA9IHRoaXMuZmluZFN0cmFuZGVkVmVydGV4ZXMoKSxcbiAgICAgICAgICBzdHJhbmRlZFZlcnRleE5hbWVzID0gc3RyYW5kZWRWZXJ0ZXhlcy5tYXAoKHN0cmFuZGVkVmVydGV4KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBzdHJhbmRlZFZlcnRleE5hbWUgPSBzdHJhbmRlZFZlcnRleC5nZXROYW1lKCk7XG5cbiAgICAgICAgICAgIHRoaXMucmVtb3ZlVmVydGV4QnlWZXJ0ZXhOYW1lKHN0cmFuZGVkVmVydGV4TmFtZSk7XG5cbiAgICAgICAgICAgIHJldHVybiBzdHJhbmRlZFZlcnRleE5hbWU7XG4gICAgICAgICAgfSk7XG5cbiAgICByZXR1cm4gc3RyYW5kZWRWZXJ0ZXhOYW1lcztcbiAgfVxuXG4gIHN0YXRpYyBmcm9tTm90aGluZygpIHtcbiAgICBjb25zdCB2ZXJ0ZXhNYXAgPSB7fSxcbiAgICAgICAgICBkaXJlY3RlZEdyYXBoID0gbmV3IERpcmVjdGVkR3JhcGgodmVydGV4TWFwKTtcbiAgICBcbiAgICByZXR1cm4gZGlyZWN0ZWRHcmFwaDsgICAgXG4gIH1cbn1cbiJdLCJuYW1lcyI6WyJEaXJlY3RlZEdyYXBoIiwiZmluZCIsImZpcnN0IiwiYXJyYXlVdGlsaXRpZXMiLCJ2ZXJ0ZXhNYXAiLCJnZXRWZXJ0ZXhNYXAiLCJnZXRWZXJ0ZXhlcyIsInZlcnRleE1hcFZhbHVlcyIsIk9iamVjdCIsInZhbHVlcyIsInZlcnRleGVzIiwiZ2V0VmVydGV4TmFtZXMiLCJ2ZXJ0ZXhNYXBLZXlzIiwia2V5cyIsInZlcnRleE5hbWVzIiwiZ2V0T3JkZXJlZFZlcnRleE5hbWVzIiwib3JkZXJWZXJ0ZXhlcyIsIm9yZGVyZWRWZXJ0ZXhlcyIsIm9yZGVyZWRWZXJ0ZXhOYW1lcyIsInZlcnRleE5hbWVzRnJvbVZlcnRleGVzIiwiZ2V0VmVydGV4QnlWZXJ0ZXhOYW1lIiwidmVydGV4TmFtZSIsInZlcnRleFByZXNlbnQiLCJpc1ZlcnRleFByZXNlbnRCeVZlcnRleE5hbWUiLCJ2ZXJ0ZXgiLCJnZXRFZGdlc0J5U291cmNlVmVydGV4TmFtZSIsInNvdXJjZVZlcnRleE5hbWUiLCJlZGdlcyIsInNvdXJjZVZlcnRleCIsImltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleGVzIiwiZ2V0SW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4ZXMiLCJ0YXJnZXRWZXJ0ZXhlcyIsImZvckVhY2giLCJ0YXJnZXRWZXJ0ZXgiLCJlZGdlIiwiRWRnZSIsImZyb21Tb3VyY2VWZXJ0ZXhBbmRUYXJnZXRWZXJ0ZXgiLCJwdXNoIiwiZ2V0RWRnZXNCeVRhcmdldFZlcnRleE5hbWUiLCJ0YXJnZXRWZXJ0ZXhOYW1lIiwiaW1tZWRpYXRlUHJlZGVjZXNzb3JWZXJ0ZXhlcyIsImdldEltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4ZXMiLCJzb3VyY2VWZXJ0ZXhlcyIsImFyZUN5Y2xlc1ByZXNlbnQiLCJjeWNsZXNQcmVzZW50Iiwic29tZSIsInNvdXJjZVZlcnRleEluZGV4IiwiZ2V0SW5kZXgiLCJjeWNsaWNFZGdlUHJlc2VudCIsInNvbWVJbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgiLCJpbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgiLCJ0YXJnZXRWZXJ0ZXhJbmRleCIsImdldEZpcnN0Q3ljbGUiLCJmaXJzdEN5Y2xlIiwiYmFja0VkZ2VzIiwiZ2V0QmFja0VkZ2VzIiwiZmlyc3RCYWNrRWRnZSIsImRpcmVjdGVkR3JhcGgiLCJiYWNrRWRnZSIsImN5Y2xlIiwiQ3ljbGUiLCJmcm9tQmFja0VkZ2VBbmREaXJlY3RlZEdyYXBoIiwiZm9yRWFjaEltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleCIsImlzRWRnZVByZXNlbnQiLCJlZGdlUHJlc2VudCIsImdldFNvdXJjZVZlcnRleE5hbWUiLCJnZXRUYXJnZXRWZXJ0ZXhOYW1lIiwiaXNFZGdlUHJlc2VudEJ5VGFyZ2V0VmVydGV4IiwidmVydGV4TmFtZXNJbmNsdWRlc1ZlcnRleE5hbWUiLCJpbmNsdWRlcyIsImdldEltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleE5hbWVzQnlWZXJ0ZXhOYW1lIiwiaW1tZWRpYXRlU3VjY2Vzc29yVmVydGV4TmFtZXMiLCJnZXRJbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXhOYW1lcyIsImdldEltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4TmFtZXNCeVZlcnRleE5hbWUiLCJpbW1lZGlhdGVQcmVkZWNlc3NvclZlcnRleE5hbWVzIiwiZ2V0SW1tZWRpYXRlUHJlZGVjZXNzb3JWZXJ0ZXhOYW1lcyIsImlzRWRnZVByZXNlbnRCeVNvdXJjZVZlcnRleE5hbWVBbmRUYXJnZXRWZXJ0ZXhOYW1lIiwiZnJvbVNvdXJjZVZlcnRleE5hbWVBbmRUYXJnZXRWZXJ0ZXhOYW1lIiwiYWRkVmVydGV4QnlWZXJ0ZXhOYW1lIiwidmVydGV4TmFtZXNMZW5ndGgiLCJsZW5ndGgiLCJuYW1lIiwiaW5kZXgiLCJWZXJ0ZXgiLCJmcm9tTmFtZUFuZEluZGV4Iiwic2V0VmVydGV4QnlWZXJ0ZXhOYW1lIiwicmVtb3ZlVmVydGV4QnlWZXJ0ZXhOYW1lIiwiZmlsdGVyQmFja0VkZ2VzIiwiaW1tZWRpYXRlU3VjY2Vzc1ZlcnRleCIsImltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4IiwicmVtb3ZlSW1tZWRpYXRlUHJlZGVjZXNzb3JWZXJ0ZXgiLCJmb3JFYWNoSW1tZWRpYXRlUHJlZGVjZXNzb3JWZXJ0ZXgiLCJyZW1vdmVJbW1lZGlhdGVTdWNjZXNzb3JWZXJ0ZXgiLCJkZWxldGVWZXJ0ZXhCeVZlcnRleE5hbWUiLCJkZWxldGVkVmVydGV4IiwiZGVsZXRlZFZlcnRleEluZGV4IiwidmVydGV4SW5kZXgiLCJkZWNyZW1lbnRJbmRleCIsImFkZFZlcnRleGVzQnlWZXJ0ZXhOYW1lcyIsInJlbW92ZVZlcnRleGVzQnlWZXJ0ZXhOYW1lcyIsImFkZEVkZ2UiLCJyZW9yZGVyVmVydGV4ZXNCeVNvdXJjZVZlcnRleEFuZFRhcmdldFZlcnRleCIsImFkZEltbWVkaWF0ZVN1Y2Nlc3NvclZlcnRleCIsImFkZEltbWVkaWF0ZVByZWRlY2Vzc29yVmVydGV4IiwiYWRkRWRnZXMiLCJyZW1vdmVFZGdlIiwicmVtb3ZlU3RyYW5kZWRWZXJ0ZXhlcyIsImVkZ2VDeWNsaWMiLCJpc0VkZ2VDeWNsaWMiLCJzb3VyY2VWZXJ0ZXhTdHJhbmRlZCIsImlzU3RyYW5kZWQiLCJ0YXJnZXRWZXJ0ZXhTdHJhbmRlZCIsInJlbW92ZUVkZ2VzIiwicmVtb3ZlQWxsRWRnZXNBbmRWZXJ0ZXhlcyIsImFkZEVkZ2VCeVNvdXJjZVZlcnRleE5hbWVBbmRUYXJnZXRWZXJ0ZXhOYW1lIiwic291cmNlVmVydGV4Rm9yd2FyZHNSZWFjaGFibGUiLCJpc1ZlcnRleEZvcndhcmRzUmVhY2hhYmxlIiwiZm9yd2FyZHNSZWFjaGFibGVWZXJ0ZXhlcyIsInJldHJpZXZlRm9yd2FyZHNSZWFjaGFibGVWZXJ0ZXhlcyIsImJhY2t3YXJkc1JlYWNoYWJsZVZlcnRleGVzIiwicmV0cmlldmVCYWNrd2FyZHNSZWFjaGFibGVWZXJ0ZXhlcyIsInJlYWNoYWJsZVZlcnRleGVzIiwicmVhY2hhYmxlSW5kZXhlcyIsImluZGV4ZXNGcm9tVmVydGV4ZXMiLCJvcmRlckluZGV4ZXMiLCJyZWFjaGFibGVWZXJ0ZXgiLCJyZWFjaGFibGVJbmRleCIsInNldEluZGV4Iiwic291cmNlVmVydGV4UmVhY2hhYmxlIiwiaXNWZXJ0ZXhSZWFjaGFibGUiLCJmaW5kU3RyYW5kZWRWZXJ0ZXhlcyIsInN0cmFuZGVkVmVydGV4ZXMiLCJ2ZXJ0ZXhTdHJhbmRlZCIsInN0cmFuZGVkVmVydGV4TmFtZXMiLCJtYXAiLCJzdHJhbmRlZFZlcnRleCIsInN0cmFuZGVkVmVydGV4TmFtZSIsImdldE5hbWUiLCJmcm9tTm90aGluZyJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBYUE7OztlQUFxQkE7OzsyQkFYVTs2REFFZDs4REFDQzsrREFDQzt1QkFFK0I7eUJBQ0s7Ozs7OztBQUV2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