import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: '../server/src/schema/schema.graphql',
  documents: ['src/shared/api/documents/**/*.graphql'],
  generates: {
    'src/shared/api/graphql.generated.ts': {
      plugins: ['typescript', 'typescript-operations', 'typescript-rtk-query'],
      config: {
        importBaseApiFrom: '@/shared/api/baseApi',
        exportHooks: false,
      },
    },
  },
};

export default config;
