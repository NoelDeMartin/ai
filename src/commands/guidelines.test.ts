import { vol } from 'memfs';
import { describe, expect, it } from 'vitest';

import { testCommand } from '#/testing/commands.ts';
import { copyToVirtualFilesystem } from '#/testing/filesystem.ts';

import GuidelinesCommand from './guidelines.ts';

describe('guidelines command', () => {
    it('Detects stack', async () => {
        // Arrange
        copyToVirtualFilesystem('corpus/guidelines/laravel.md');
        copyToVirtualFilesystem('corpus/guidelines/vue.md');

        vol.fromJSON({
            'composer.json': JSON.stringify({
                dependencies: {
                    'laravel/framework': '^10.0',
                },
            }),
        });

        // Act
        const { output } = await testCommand(GuidelinesCommand);

        // Assert
        expect(output).toContain('Laravel Best Practices');
        expect(output).not.toContain('Vue Best Practices');
    });

    it('Detects TypeScript stack from tsconfig.json', async () => {
        // Arrange
        copyToVirtualFilesystem('corpus/guidelines/typescript.md');
        copyToVirtualFilesystem('corpus/guidelines/vue.md');

        vol.fromJSON({
            'tsconfig.json': '{}',
        });

        // Act
        const { output } = await testCommand(GuidelinesCommand);

        // Assert
        expect(output).toContain('TypeScript Best Practices');
        expect(output).not.toContain('Vue Best Practices');
    });

    it('Detects TypeScript stack from package.json', async () => {
        // Arrange
        copyToVirtualFilesystem('corpus/guidelines/typescript.md');
        copyToVirtualFilesystem('corpus/guidelines/vue.md');

        vol.fromJSON({
            'package.json': JSON.stringify({
                devDependencies: {
                    typescript: '^6.0.0',
                },
            }),
        });

        // Act
        const { output } = await testCommand(GuidelinesCommand);

        // Assert
        expect(output).toContain('TypeScript Best Practices');
        expect(output).not.toContain('Vue Best Practices');
    });
});
