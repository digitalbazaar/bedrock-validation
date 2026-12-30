/*!
 * Copyright (c) 2012-2026 Digital Bazaar, Inc.
 */
import {extend as _extend} from '../lib/helpers.js';
import idOrObjectWithId from './helpers/idOrObjectWithId.js';
import proof from './proof.js';
import verifiableCredential from './verifiableCredential.js';

const schema = {
  title: 'Verifiable Presentation',
  type: 'object',
  additionalProperties: true,
  properties: {
    '@context': {
      type: 'array',
      minItems: 1,
      // the first context must be the VC context
      items: [{
        type: 'string',
        const: 'https://www.w3.org/2018/credentials/v1'
      }],
      // additional contexts maybe strings or objects
      additionalItems: {
        anyOf: [{type: 'string'}, {type: 'object'}]
      }
    },
    id: idOrObjectWithId(),
    type: {
      anyOf: [
        {type: 'string', const: 'VerifiablePresentation'},
        {
          type: 'array',
          minItems: 1,
          // the first type must be VerifiablePresentation
          items: [{type: 'string', const: 'VerifiablePresentation'}],
          // additional types must be strings
          additionalItems: {type: 'string'}
        }
      ]
    },
    verifiableCredential: {
      anyOf: [
        verifiableCredential(),
        {type: 'array', minItems: 1, items: verifiableCredential()}
      ]
    },
    holder: idOrObjectWithId(),
    proof: proof()
  },
  required: ['@context', 'type']
};

export default function(extend) {
  if(extend) {
    return _extend(true, structuredClone(schema), extend);
  }
  return schema;
}
