/*
 *  Copyright (c) 2015 The WebRTC project authors. All Rights Reserved.
 *
 *  Use of this source code is governed by a BSD-style license
 *  that can be found in the LICENSE file in the root of the source
 *  tree.
 */

'use strict';

// Put variables in global scope to make them available to the browser console.


const video = document.querySelector('video');
const canvas = window.canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
context.clearRect(0, 0, canvas.width, canvas.height);


var data = canvas.toDataURL('image/jpg');
 const photo = document.querySelector('#photo');
 photo.setAttribute('src', '');
const canvasdiv = window.canvas = document.querySelector('#canvasdiv');
canvasdiv.style.display='none';



var facingMode = "environment";

const constraints = {
  audio: false,
  video: {
      facingMode: facingMode
    }
};



function handleSuccess(stream) {
  window.stream = stream; // make stream available to browser console
  video.srcObject = stream;
}

function handleError(error) {
  console.log('navigator.MediaDevices.getUserMedia error: ', error.message, error.name);
}


function start() {
navigator.mediaDevices.getUserMedia(constraints).then(handleSuccess).catch(handleError);
const context = canvas.getContext('2d');
context.clearRect(0, 0, canvas.width, canvas.height);


//set video to 320 proportions

const videodiv =document.getElementById("videodiv");
videodiv.style.display='block';

}

start();