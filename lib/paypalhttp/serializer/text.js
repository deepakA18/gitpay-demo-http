'use strict';

const { types } = require('util');

class Text {
  encode(request) {
    const body = request.body;
    if (body === null || body === undefined) {
      return '';
    }
    if (typeof body === 'string') {
      return body;
    }
    // The native type check also recognizes views from other JS contexts.
    if (types && types.isUint8Array(body) && !Buffer.isBuffer(body)) {
      return Buffer.from(body.buffer, body.byteOffset, body.byteLength).toString('utf8');
    }
    return body.toString();
  }

  decode(body) {
    if (body instanceof Uint8Array) {
      return Buffer.from(body.buffer, body.byteOffset, body.byteLength).toString('utf8');
    }
    if (body === null || body === undefined) {
      return '';
    }
    if (typeof body === 'string') {
      return body;
    }
    return body.toString();
  }

  contentType() {
    return /^text\/.*/;
  }
}

module.exports.Text = Text;