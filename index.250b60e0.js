// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"aySYK":[function(require,module,exports) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SECURE = false;
var HMR_ENV_HASH = "d6ea1d42532a7575";
module.bundle.HMR_BUNDLE_ID = "075bdabb250b60e0";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_ENV_HASH, HMR_SECURE, chrome, browser, globalThis, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: mixed;
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = "__parcel__error__overlay__";
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData,
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData = undefined;
}
module.bundle.Module = Module;
var checkedAssets, acceptedAssets, assetsToAccept /*: Array<[ParcelRequire, string]> */ ;
function getHostname() {
    return HMR_HOST || (location.protocol.indexOf("http") === 0 ? location.hostname : "localhost");
}
function getPort() {
    return HMR_PORT || location.port;
} // eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== "undefined") {
    var hostname = getHostname();
    var port = getPort();
    var protocol = HMR_SECURE || location.protocol == "https:" && !/localhost|127.0.0.1|0.0.0.0/.test(hostname) ? "wss" : "ws";
    var ws = new WebSocket(protocol + "://" + hostname + (port ? ":" + port : "") + "/"); // Web extension context
    var extCtx = typeof chrome === "undefined" ? typeof browser === "undefined" ? null : browser : chrome; // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes("test.js");
    } // $FlowFixMe
    ws.onmessage = async function(event) {
        checkedAssets = {} /*: {|[string]: boolean|} */ ;
        acceptedAssets = {} /*: {|[string]: boolean|} */ ;
        assetsToAccept = [];
        var data = JSON.parse(event.data);
        if (data.type === "update") {
            // Remove error overlay if there is one
            if (typeof document !== "undefined") removeErrorOverlay();
            let assets = data.assets.filter((asset)=>asset.envHash === HMR_ENV_HASH); // Handle HMR Update
            let handled = assets.every((asset)=>{
                return asset.type === "css" || asset.type === "js" && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
            });
            if (handled) {
                console.clear(); // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
                if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") window.dispatchEvent(new CustomEvent("parcelhmraccept"));
                await hmrApplyUpdates(assets);
                for(var i = 0; i < assetsToAccept.length; i++){
                    var id = assetsToAccept[i][1];
                    if (!acceptedAssets[id]) hmrAcceptRun(assetsToAccept[i][0], id);
                }
            } else fullReload();
        }
        if (data.type === "error") {
            // Log parcel errors to console
            for (let ansiDiagnostic of data.diagnostics.ansi){
                let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
                console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + "\n" + stack + "\n\n" + ansiDiagnostic.hints.join("\n"));
            }
            if (typeof document !== "undefined") {
                // Render the fancy html overlay
                removeErrorOverlay();
                var overlay = createErrorOverlay(data.diagnostics.html); // $FlowFixMe
                document.body.appendChild(overlay);
            }
        }
    };
    ws.onerror = function(e) {
        console.error(e.message);
    };
    ws.onclose = function() {
        console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
    };
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] ✨ Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, "") : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          🚨 ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + "</div>").join("")}
        </div>
        ${diagnostic.documentation ? `<div>📝 <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ""}
      </div>
    `;
    }
    errorHTML += "</div>";
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if ("reload" in location) location.reload();
    else if (extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute("href", link.getAttribute("href").split("?")[0] + "?" + Date.now()); // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout) return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href = links[i].getAttribute("href");
            var hostname = getHostname();
            var servedFromHMRServer = hostname === "localhost" ? new RegExp("^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):" + getPort()).test(href) : href.indexOf(hostname + ":" + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === "js") {
        if (typeof document !== "undefined") {
            let script = document.createElement("script");
            script.src = asset.url + "?t=" + Date.now();
            if (asset.outputFormat === "esmodule") script.type = "module";
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === "function") {
            // Worker scripts
            if (asset.outputFormat === "esmodule") return import(asset.url + "?t=" + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + "?t=" + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension bugfix for Chromium
                    // https://bugs.chromium.org/p/chromium/issues/detail?id=1255412#c12
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3) {
                        if (typeof ServiceWorkerGlobalScope != "undefined" && global instanceof ServiceWorkerGlobalScope) {
                            extCtx.runtime.reload();
                            return;
                        }
                        asset.url = extCtx.runtime.getURL("/__parcel_hmr_proxy__?url=" + encodeURIComponent(asset.url + "?t=" + Date.now()));
                        return hmrDownload(asset);
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle, asset) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === "css") reloadCSS();
    else if (asset.type === "js") {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
             // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        } else if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        } // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id]; // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle, id, depsByBundle) {
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
     // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle, id, depsByBundle) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) return true;
        return hmrAcceptCheck(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return true;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    assetsToAccept.push([
        bundle,
        id
    ]);
    if (!cached || cached.hot && cached.hot._acceptCallbacks.length) return true;
}
function hmrAcceptRun(bundle, id) {
    var cached = bundle.cache[id];
    bundle.hotData = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData;
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData);
    });
    delete bundle.cache[id];
    bundle(id);
    cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) cached.hot._acceptCallbacks.forEach(function(cb) {
        var assetsToAlsoAccept = cb(function() {
            return getParents(module.bundle.root, id);
        });
        if (assetsToAlsoAccept && assetsToAccept.length) // $FlowFixMe[method-unbinding]
        assetsToAccept.push.apply(assetsToAccept, assetsToAlsoAccept);
    });
    acceptedAssets[id] = true;
}

},{}],"gNoa0":[function(require,module,exports) {
const elements = {
    fileInput: document.getElementById("video-file"),
    fileName: document.getElementById("video-file-name"),
    video: document.getElementById("analysis-video"),
    overlay: document.getElementById("detection-overlay"),
    videoError: document.getElementById("video-error-message"),
    playButton: document.getElementById("video-play-btn"),
    speedButton: document.getElementById("video-speed-btn"),
    analyzeButton: document.getElementById("analyze-btn"),
    stopAnalysisButton: document.getElementById("stop-analysis-btn"),
    analysisStatus: document.getElementById("analysis-status"),
    peopleCount: document.getElementById("people-count"),
    animalCount: document.getElementById("animal-count"),
    detectionSummary: document.getElementById("detection-summary"),
    inferenceTime: document.getElementById("inference-time"),
    framesAnalyzed: document.getElementById("frames-analyzed"),
    confidenceThreshold: document.getElementById("confidence-threshold"),
    confidenceValue: document.getElementById("confidence-value"),
    timeline: document.getElementById("video-timeline"),
    timelineMarkers: document.getElementById("detection-markers"),
    timestamp: document.getElementById("video-timestamp"),
    connectButton: document.getElementById("webrtc-connect-btn"),
    disconnectButton: document.getElementById("webrtc-disconnect-btn"),
    remoteVideo: document.getElementById("webrtc-video"),
    connectionState: document.getElementById("connection-state"),
    iceState: document.getElementById("ice-state"),
    codec: document.getElementById("codec-value"),
    roundTripTime: document.getElementById("rtt-value"),
    bitrate: document.getElementById("bitrate-value"),
    candidateCount: document.getElementById("candidate-count"),
    webrtcStatus: document.getElementById("webrtc-status"),
    webrtcLog: document.getElementById("webrtc-log")
};
const missingElements = Object.entries(elements).filter(([, element])=>!element).map(([name])=>name);
if (missingElements.length) throw new Error(`Video lab is missing required elements: ${missingElements.join(", ")}`);
const animalLabels = new Set([
    "bird",
    "cat",
    "dog",
    "horse",
    "sheep",
    "cow",
    "elephant",
    "bear",
    "zebra",
    "giraffe"
]);
let videoObjectUrl = null;
let playbackSpeedIndex = 0;
const playbackSpeeds = [
    1,
    2,
    3
];
const playbackState = {
    isPlaying: false,
    isPaused: true,
    currentTime: 0,
    currentSpeed: playbackSpeeds[playbackSpeedIndex]
};
const frameSampleInterval = 0.6;
let detectorPromise = null;
let detector = null;
let analysisActive = false;
let analysisCompletedForVideo = false;
let analysisTimer = null;
let inferenceInProgress = false;
let analysisRun = 0;
const analyzedFrameKeys = new Set();
const analyzedFrameDetails = new Map();
const detectionMarkers = new Map();
let peerConnection = null;
let remotePeerConnection = null;
let capturedStream = null;
let statsTimer = null;
let previousBytesSent = null;
let previousStatsTime = null;
function setStatus(element, message, isError = false) {
    element.textContent = message;
    element.classList.toggle("text-red-300", isError);
    element.classList.toggle("text-gray-400", !isError);
}
function updatePlayButton() {
    playbackState.isPlaying = !elements.video.paused && !elements.video.ended;
    playbackState.isPaused = elements.video.paused || elements.video.ended;
    elements.playButton.textContent = playbackState.isPlaying ? "Pause" : "Play";
    elements.playButton.setAttribute("aria-label", playbackState.isPlaying ? "Pause video" : "Play video");
}
function showVideoError(message) {
    elements.videoError.textContent = message;
    elements.videoError.classList.remove("hidden");
    elements.videoError.classList.add("flex");
    elements.playButton.disabled = true;
    elements.speedButton.disabled = true;
    elements.analyzeButton.disabled = true;
    elements.connectButton.disabled = true;
    elements.timeline.disabled = true;
    setStatus(elements.analysisStatus, message, true);
}
function clearVideoError() {
    elements.videoError.textContent = "";
    elements.videoError.classList.add("hidden");
    elements.videoError.classList.remove("flex");
}
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "00:00";
    const total = Math.max(0, Math.floor(seconds));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor(total % 3600 / 60);
    const remainder = total % 60;
    const clock = [
        hours,
        minutes,
        remainder
    ].map((part)=>String(part).padStart(2, "0"));
    return hours ? clock.join(":") : clock.slice(1).join(":");
}
function updateTimeline() {
    playbackState.currentTime = elements.video.currentTime || 0;
    const duration = Number.isFinite(elements.video.duration) ? elements.video.duration : 0;
    elements.timeline.max = String(duration);
    elements.timeline.value = String(elements.video.currentTime || 0);
    elements.timestamp.textContent = `${formatTime(elements.video.currentTime)} / ${formatTime(duration)}`;
}
function clearDetectionState() {
    analysisCompletedForVideo = false;
    analyzedFrameKeys.clear();
    analyzedFrameDetails.clear();
    detectionMarkers.clear();
    elements.timelineMarkers.replaceChildren();
    elements.peopleCount.textContent = "—";
    elements.animalCount.textContent = "—";
    elements.inferenceTime.textContent = "—";
    elements.framesAnalyzed.textContent = "0";
    elements.detectionSummary.textContent = "Start analysis to inspect sampled frames.";
    const context = elements.overlay.getContext("2d");
    context.clearRect(0, 0, elements.overlay.width, elements.overlay.height);
}
function stopAnalysis(message = "Analysis stopped.") {
    analysisRun += 1;
    analysisActive = false;
    inferenceInProgress = false;
    window.clearInterval(analysisTimer);
    analysisTimer = null;
    elements.analyzeButton.disabled = !elements.video.currentSrc;
    elements.stopAnalysisButton.disabled = true;
    setStatus(elements.analysisStatus, message);
}
function storeFrameDetails(time, people, animals) {
    if (!Number.isFinite(elements.video.duration)) return;
    const frameKey = Math.floor(time / frameSampleInterval);
    analyzedFrameKeys.add(frameKey);
    analyzedFrameDetails.set(frameKey, {
        time,
        people,
        animals
    });
    elements.framesAnalyzed.textContent = String(analyzedFrameKeys.size);
    let marker = detectionMarkers.get(frameKey);
    if (people + animals === 0) {
        marker?.remove();
        detectionMarkers.delete(frameKey);
        return;
    }
    if (!marker) {
        marker = document.createElement("span");
        marker.className = "absolute top-0 h-2 w-1 -translate-x-1/2 rounded bg-amber-400";
        detectionMarkers.set(frameKey, marker);
        elements.timelineMarkers.append(marker);
    }
    const percentage = Math.min(100, Math.max(0, time / elements.video.duration * 100));
    marker.style.left = `${percentage}%`;
    marker.title = `${formatTime(time)}: ${people} people, ${animals} animals`;
}
function drawDetections(predictions) {
    const canvas = elements.overlay;
    const video = elements.video;
    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
    }
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.lineWidth = Math.max(2, canvas.width / 400);
    context.font = `${Math.max(14, canvas.width / 45)}px sans-serif`;
    predictions.forEach((prediction)=>{
        if (prediction.class !== "person" && !animalLabels.has(prediction.class)) return;
        const [x, y, width, height] = prediction.bbox;
        const color = prediction.score < 0.2 ? "#fbbf24" : prediction.class === "person" ? "#34d399" : "#60a5fa";
        const label = `${prediction.class} ${Math.round(prediction.score * 100)}%`;
        context.strokeStyle = color;
        context.fillStyle = color;
        context.strokeRect(x, y, width, height);
        const labelY = Math.max(context.measureText(label).actualBoundingBoxAscent + 8, y);
        context.fillRect(x, labelY - context.measureText(label).actualBoundingBoxAscent - 8, context.measureText(label).width + 12, context.measureText(label).actualBoundingBoxAscent + 12);
        context.fillStyle = "#07111f";
        context.fillText(label, x + 6, labelY);
    });
}
async function loadDetector() {
    if (detector) return detector;
    if (!window.cocoSsd || !window.tf) throw new Error("The in-browser vision library did not load. Check your connection and reload the page.");
    if (!detectorPromise) detectorPromise = window.cocoSsd.load({
        base: "mobilenet_v1"
    }).then((model)=>{
        detector = model;
        return model;
    }).catch((error)=>{
        detectorPromise = null;
        throw error;
    });
    return detectorPromise;
}
async function analyzeCurrentFrame() {
    if (!analysisActive || inferenceInProgress || elements.video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || elements.video.videoWidth === 0) return;
    const currentRun = analysisRun;
    inferenceInProgress = true;
    const startedAt = performance.now();
    try {
        const minimumScore = Number(elements.confidenceThreshold.value) / 100;
        const predictions = await detector.detect(elements.video, 20, minimumScore);
        if (!analysisActive || currentRun !== analysisRun) return;
        const relevantPredictions = predictions.filter((prediction)=>prediction.class === "person" || animalLabels.has(prediction.class));
        const people = relevantPredictions.filter(({ class: label  })=>label === "person").length;
        const animals = relevantPredictions.length - people;
        const lowConfidenceCount = relevantPredictions.filter((prediction)=>prediction.score < 0.2).length;
        const elapsed = performance.now() - startedAt;
        const time = elements.video.currentTime;
        drawDetections(relevantPredictions);
        elements.peopleCount.textContent = String(people);
        elements.animalCount.textContent = String(animals);
        elements.inferenceTime.textContent = `${elapsed.toFixed(0)} ms`;
        elements.detectionSummary.textContent = people + animals ? `Sampled frame at ${formatTime(time)}: ${people} people and ${animals} supported animals detected.${lowConfidenceCount ? ` ${lowConfidenceCount} low-confidence detection${lowConfidenceCount === 1 ? "" : "s"}; review the frame.` : ""}` : `No person or supported animal detected above the selected confidence threshold in the sampled frame at ${formatTime(time)}.`;
        storeFrameDetails(time, people, animals);
    } catch (error) {
        if (currentRun !== analysisRun) return;
        stopAnalysis("Frame analysis failed.");
        setStatus(elements.analysisStatus, `Frame analysis failed: ${error.message}`, true);
        console.error("Video frame analysis failed:", error);
    } finally{
        if (currentRun === analysisRun) inferenceInProgress = false;
    }
}
function startSampling() {
    window.clearInterval(analysisTimer);
    if (analysisActive && !analysisCompletedForVideo && !elements.video.paused) analysisTimer = window.setInterval(analyzeCurrentFrame, 600);
}
async function startAnalysis() {
    if (!elements.video.currentSrc) {
        setStatus(elements.analysisStatus, "Choose a video before starting analysis.", true);
        return;
    }
    elements.analyzeButton.disabled = true;
    analysisCompletedForVideo = false;
    setStatus(elements.analysisStatus, "Loading the browser-based object detector…");
    try {
        detector = await loadDetector();
        analysisActive = true;
        elements.stopAnalysisButton.disabled = false;
        setStatus(elements.analysisStatus, "Analyzing sampled frames locally in this browser.");
        if (elements.video.paused) await elements.video.play();
        startSampling();
        await analyzeCurrentFrame();
    } catch (error) {
        analysisActive = false;
        elements.analyzeButton.disabled = false;
        elements.stopAnalysisButton.disabled = true;
        setStatus(elements.analysisStatus, `Could not start analysis: ${error.message}`, true);
        console.error("Could not start video analysis:", error);
    }
}
function appendWebRtcLog(message) {
    const line = document.createElement("li");
    line.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    elements.webrtcLog.prepend(line);
    while(elements.webrtcLog.children.length > 12)elements.webrtcLog.lastElementChild.remove();
}
function waitForIceGatheringComplete(connection) {
    return new Promise((resolve, reject)=>{
        if (connection.iceGatheringState === "complete") {
            resolve();
            return;
        }
        const onStateChange = ()=>{
            if (connection.iceGatheringState === "complete") {
                connection.removeEventListener("icegatheringstatechange", onStateChange);
                resolve();
            } else if (connection.signalingState === "closed") {
                connection.removeEventListener("icegatheringstatechange", onStateChange);
                reject(new Error("Peer connection closed before ICE gathering completed."));
            }
        };
        connection.addEventListener("icegatheringstatechange", onStateChange);
        onStateChange();
    });
}
function updateConnectionStates() {
    if (!peerConnection) return;
    elements.connectionState.textContent = peerConnection.connectionState;
    elements.iceState.textContent = peerConnection.iceConnectionState;
}
async function updateWebRtcStats() {
    if (!peerConnection || peerConnection.connectionState === "closed") return;
    try {
        const stats = await peerConnection.getStats();
        let outboundVideo = null;
        let selectedPair = null;
        let remoteInbound = null;
        stats.forEach((report)=>{
            if (report.type === "outbound-rtp" && report.kind === "video" && !report.isRemote) {
                outboundVideo = report;
                const codec = stats.get(report.codecId);
                if (codec?.mimeType) elements.codec.textContent = codec.mimeType;
            }
            if (report.type === "candidate-pair" && (report.selected || report.nominated && report.state === "succeeded")) selectedPair = report;
            if (report.type === "remote-inbound-rtp" && report.kind === "video") remoteInbound = report;
        });
        const roundTripTime = remoteInbound?.roundTripTime ?? selectedPair?.currentRoundTripTime;
        elements.roundTripTime.textContent = Number.isFinite(roundTripTime) ? `${(roundTripTime * 1000).toFixed(0)} ms` : "—";
        const now = performance.now();
        if (outboundVideo && previousBytesSent !== null && previousStatsTime !== null) {
            const elapsedSeconds = (now - previousStatsTime) / 1000;
            const bitsPerSecond = (outboundVideo.bytesSent - previousBytesSent) * 8 / elapsedSeconds;
            elements.bitrate.textContent = Number.isFinite(bitsPerSecond) && elapsedSeconds > 0 ? `${(bitsPerSecond / 1000).toFixed(0)} kbps` : "—";
        }
        previousBytesSent = outboundVideo?.bytesSent ?? null;
        previousStatsTime = now;
    } catch (error) {
        setStatus(elements.webrtcStatus, `Could not read WebRTC statistics: ${error.message}`, true);
        console.error("Could not read WebRTC statistics:", error);
    }
}
async function startWebRtcLoopback() {
    if (!elements.video.currentSrc || elements.video.readyState < HTMLMediaElement.HAVE_METADATA) {
        setStatus(elements.webrtcStatus, "Choose a video before starting the loopback.", true);
        return;
    }
    const captureStream = elements.video.captureStream || elements.video.mozCaptureStream;
    if (typeof captureStream !== "function" || typeof window.RTCPeerConnection !== "function") {
        setStatus(elements.webrtcStatus, "This browser does not support video capture or WebRTC loopback.", true);
        return;
    }
    elements.connectButton.disabled = true;
    setStatus(elements.webrtcStatus, "Starting local peer-to-peer negotiation…");
    appendWebRtcLog("Creating two local peer connections; no signaling server or TURN service is used.");
    try {
        if (elements.video.paused) await elements.video.play();
        capturedStream = captureStream.call(elements.video);
        peerConnection = new RTCPeerConnection();
        remotePeerConnection = new RTCPeerConnection();
        const remoteConnection = remotePeerConnection;
        peerConnection.addEventListener("connectionstatechange", ()=>{
            updateConnectionStates();
        });
        remoteConnection.addEventListener("connectionstatechange", ()=>{
            if (peerConnection) elements.connectionState.textContent = `${peerConnection.connectionState} / ${remoteConnection.connectionState}`;
        });
        peerConnection.addEventListener("iceconnectionstatechange", updateConnectionStates);
        remoteConnection.addEventListener("iceconnectionstatechange", ()=>{
            elements.iceState.textContent = `${peerConnection?.iceConnectionState || "closed"} / ${remoteConnection.iceConnectionState}`;
        });
        remoteConnection.addEventListener("track", ({ streams , track  })=>{
            elements.remoteVideo.srcObject = streams[0] || new MediaStream([
                track
            ]);
            elements.remoteVideo.play().catch((error)=>{
                setStatus(elements.webrtcStatus, `Remote playback needs interaction: ${error.message}`, true);
                console.error("Remote WebRTC video playback failed:", error);
            });
            appendWebRtcLog(`Received remote ${track.kind} track.`);
        });
        capturedStream.getTracks().forEach((track)=>{
            peerConnection.addTrack(track, capturedStream);
        });
        appendWebRtcLog("Creating SDP offer.");
        await peerConnection.setLocalDescription(await peerConnection.createOffer());
        await waitForIceGatheringComplete(peerConnection);
        const localSdp = peerConnection.localDescription;
        await remoteConnection.setRemoteDescription(localSdp);
        appendWebRtcLog("Applied offer and gathered local ICE candidates.");
        await remoteConnection.setLocalDescription(await remoteConnection.createAnswer());
        await waitForIceGatheringComplete(remoteConnection);
        await peerConnection.setRemoteDescription(remoteConnection.localDescription);
        appendWebRtcLog("Applied answer; waiting for the local ICE pair to connect.");
        const candidateMatches = localSdp.sdp.match(/^a=candidate:/gm) || [];
        elements.candidateCount.textContent = String(candidateMatches.length);
        elements.disconnectButton.disabled = false;
        updateConnectionStates();
        await updateWebRtcStats();
        statsTimer = window.setInterval(updateWebRtcStats, 1000);
        setStatus(elements.webrtcStatus, "Loopback negotiated locally. This is peer-to-peer, not an SFU.");
    } catch (error) {
        stopWebRtcLoopback();
        setStatus(elements.webrtcStatus, `WebRTC setup failed: ${error.message}`, true);
        appendWebRtcLog(`Negotiation failed: ${error.message}`);
        console.error("WebRTC loopback setup failed:", error);
    }
}
function stopWebRtcLoopback() {
    window.clearInterval(statsTimer);
    statsTimer = null;
    if (peerConnection) {
        peerConnection.close();
        peerConnection = null;
    }
    if (remotePeerConnection) {
        remotePeerConnection.close();
        remotePeerConnection = null;
    }
    capturedStream?.getTracks().forEach((track)=>track.stop());
    capturedStream = null;
    elements.remoteVideo.pause();
    elements.remoteVideo.srcObject = null;
    elements.connectButton.disabled = !elements.video.currentSrc;
    elements.disconnectButton.disabled = true;
    elements.connectionState.textContent = "closed";
    elements.iceState.textContent = "closed";
    elements.codec.textContent = "—";
    elements.roundTripTime.textContent = "—";
    elements.bitrate.textContent = "—";
    elements.candidateCount.textContent = "—";
    previousBytesSent = null;
    previousStatsTime = null;
}
elements.fileInput.addEventListener("change", ()=>{
    const [file] = elements.fileInput.files;
    if (!file) return;
    elements.fileInput.value = "";
    stopAnalysis("Video loading…");
    stopWebRtcLoopback();
    elements.video.pause();
    elements.video.removeAttribute("src");
    elements.video.load();
    if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
    videoObjectUrl = null;
    clearVideoError();
    clearDetectionState();
    elements.fileName.textContent = file.name;
    elements.analyzeButton.disabled = true;
    elements.connectButton.disabled = true;
    elements.timeline.disabled = true;
    elements.playButton.disabled = true;
    elements.speedButton.disabled = true;
    if (file.type && !file.type.startsWith("video/")) {
        showVideoError("This file is not a supported video. Choose a video file such as an MP4 encoded with H.264 video and AAC audio.");
        elements.fileInput.value = "";
        return;
    }
    videoObjectUrl = URL.createObjectURL(file);
    elements.video.src = videoObjectUrl;
    elements.video.load();
    updateTimeline();
    setStatus(elements.analysisStatus, "Loading selected video…");
});
elements.video.addEventListener("loadedmetadata", ()=>{
    clearVideoError();
    updateTimeline();
    elements.timeline.disabled = false;
    elements.analyzeButton.disabled = false;
    elements.connectButton.disabled = false;
    elements.playButton.disabled = false;
    elements.speedButton.disabled = false;
    playbackSpeedIndex = 0;
    elements.video.playbackRate = playbackSpeeds[playbackSpeedIndex];
    playbackState.currentSpeed = playbackSpeeds[playbackSpeedIndex];
    elements.speedButton.textContent = `${playbackSpeeds[playbackSpeedIndex]}×`;
    elements.speedButton.setAttribute("aria-label", `Playback speed ${playbackSpeeds[playbackSpeedIndex]}x`);
    updatePlayButton();
    setStatus(elements.analysisStatus, "Video ready. Start analysis when you are ready.");
});
elements.video.addEventListener("timeupdate", updateTimeline);
elements.video.addEventListener("play", startSampling);
elements.video.addEventListener("play", updatePlayButton);
elements.video.addEventListener("pause", ()=>{
    window.clearInterval(analysisTimer);
    analysisTimer = null;
    updatePlayButton();
});
elements.video.addEventListener("ended", updatePlayButton);
elements.video.addEventListener("ended", ()=>{
    if (!analysisActive) return;
    analysisCompletedForVideo = true;
    stopAnalysis("Analysis complete. Replaying this video will not count its sampled frames again.");
});
elements.video.addEventListener("seeked", ()=>{
    if (analysisActive && !analysisCompletedForVideo) analyzeCurrentFrame();
});
elements.video.addEventListener("error", ()=>{
    if (!videoObjectUrl || elements.video.currentSrc !== videoObjectUrl) return;
    stopAnalysis("Video playback failed.");
    stopWebRtcLoopback();
    const errorCode = elements.video.error?.code;
    const message = errorCode === MediaError.MEDIA_ERR_ABORTED ? "Video loading was interrupted. Choose the file again to retry." : errorCode === MediaError.MEDIA_ERR_NETWORK ? "The browser could not read this video file. Check the file and try again." : "This video is not supported or may be corrupted. Try an MP4 file encoded with H.264 video and AAC audio.";
    showVideoError(message);
});
elements.playButton.addEventListener("click", async ()=>{
    if (elements.video.paused) try {
        await elements.video.play();
    } catch (error) {
        showVideoError(`Video playback could not start: ${error.message}`);
        console.error("Video playback failed:", error);
    }
    else elements.video.pause();
});
elements.speedButton.addEventListener("click", ()=>{
    playbackSpeedIndex = (playbackSpeedIndex + 1) % playbackSpeeds.length;
    const speed = playbackSpeeds[playbackSpeedIndex];
    elements.video.playbackRate = speed;
    playbackState.currentSpeed = speed;
    elements.speedButton.textContent = `${speed}×`;
    elements.speedButton.setAttribute("aria-label", `Playback speed ${speed}x`);
});
elements.timeline.addEventListener("input", ()=>{
    elements.video.currentTime = Number(elements.timeline.value);
});
elements.confidenceThreshold.addEventListener("input", ()=>{
    elements.confidenceValue.textContent = `${elements.confidenceThreshold.value}%`;
});
elements.analyzeButton.addEventListener("click", startAnalysis);
elements.stopAnalysisButton.addEventListener("click", ()=>stopAnalysis());
elements.connectButton.addEventListener("click", startWebRtcLoopback);
elements.disconnectButton.addEventListener("click", ()=>{
    stopWebRtcLoopback();
    setStatus(elements.webrtcStatus, "Loopback stopped and media tracks released.");
    appendWebRtcLog("Closed peer connection and stopped captured tracks.");
});
window.addEventListener("beforeunload", ()=>{
    stopAnalysis();
    stopWebRtcLoopback();
    if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
});

},{}]},["aySYK","gNoa0"], "gNoa0", "parcelRequire6aa4")

//# sourceMappingURL=index.250b60e0.js.map
