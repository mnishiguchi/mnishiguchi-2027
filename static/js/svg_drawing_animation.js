/**
 * svganimations2.js v1.0.0
 * http://www.codrops.com
 *
 * the svg path animation is based on http://24ways.org/2013/animating-vectors-with-svg/ by Brian Suda (@briansuda)
 *
 * Licensed under the MIT license.
 * http://www.opensource.org/licenses/mit-license.php
 *
 * Copyright 2013, Codrops
 * http://www.codrops.com
 */
export default {
  init() {
    const rootClassName = `mn-svg-line-drawing`
    const pathClassName = `${rootClassName} path`;
    const imgClassName = `${rootClassName} img`;
    const svgClassName = `${rootClassName} svg`;

    document.addEventListener('DOMContentLoaded', function () {
      // Do nothing if the images are already visible. This occurs when a page is re-visited.
      const visibleImgs = Array.prototype.slice.call(
        document.querySelectorAll(`.${imgClassName}[aria-hidden="false"]`)
      );
      if (visibleImgs.length > 0) return;

      window.requestAnimFrame = (function () {
        return (
          window.requestAnimationFrame ||
          window.webkitRequestAnimationFrame ||
          window.mozRequestAnimationFrame ||
          window.oRequestAnimationFrame ||
          window.msRequestAnimationFrame ||
          function (callback) {
            window.setTimeout(callback, 1000 / 60);
          }
        );
      })();

      window.cancelAnimFrame = (function () {
        return (
          window.cancelAnimationFrame ||
          window.webkitCancelAnimationFrame ||
          window.mozCancelAnimationFrame ||
          window.oCancelAnimationFrame ||
          window.msCancelAnimationFrame ||
          function (id) {
            window.clearTimeout(id);
          }
        );
      })();

      const svgs =
          Array.prototype.slice.call(document.querySelectorAll(`.${svgClassName}`))
      const hiddenImgs =
          Array.prototype.slice.call(document.querySelectorAll(`.${imgClassName}[aria-hidden="true"]`))

      let currentFrame = 0
      let totalFrames = 60
      let pathElements = []
      let pathLengths = []
      let animRef = 0;

      function init() {
        [].slice.call(document.querySelectorAll(`.${pathClassName}`)).forEach(function (el, i) {
          pathElements[i] = el;
          const l = pathElements[i].getTotalLength();
          pathLengths[i] = l;
          pathElements[i].style.strokeDasharray = `${l} ${l}`;
          pathElements[i].style.strokeDashoffset = l;
        });
      }

      function draw() {
        const progress = currentFrame / totalFrames;

        if (progress > 1) {
          window.cancelAnimFrame(animRef);
          showPage();
        } else {
          currentFrame++;

          for (var j = 0; j < pathElements.length; j++) {
            pathElements[j].style.strokeDashoffset = Math.floor(pathLengths[j] * (1 - progress));
          }

          animRef = window.requestAnimFrame(draw);
        }
      }

      function showPage() {
        svgs.forEach(function (el, _i) {
          el.setAttribute('aria-hidden', true);
        });

        hiddenImgs.forEach(function (el, _i) {
          el.setAttribute('aria-hidden', false);
        });
      }

      init();
      draw();
    });
  },
};
