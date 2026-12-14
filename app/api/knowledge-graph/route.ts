import { buildKnowledgeGraph, discoveryHeaders } from '@/lib/knowledge-graph';

export async function GET() {
  return Response.json(buildKnowledgeGraph(), {
    headers: {
      ...discoveryHeaders(),
      'content-type': 'application/ld+json; charset=utf-8',
    },
  });
}
