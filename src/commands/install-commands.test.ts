import os from 'node:os';
import { resolve } from 'node:path';

import { vol } from 'memfs';
import { describe, expect, it } from 'vitest';

import { testCommand } from '#/testing/commands.ts';
import { copyToVirtualFilesystem, createVirtualFile } from '#/testing/filesystem.ts';

import InstallCommandsCommand from './install-commands.ts';

describe('install-commands command', () => {
    it('creates antigravity skill', async () => {
        // Arrange
        createVirtualFile(
            'corpus/commands/commit.md',
            `
                ---
                description: Create a new commit
                ---

                Create a new commit with the changes in the git staging area, following these instructions: <arguments />
            `,
        );

        // Act
        await testCommand(InstallCommandsCommand);

        // Assert
        expect(vol.readFileSync(resolve(os.homedir(), '.gemini/skills/commit/SKILL.md'), 'utf-8'))
            .toMatchInlineSnapshot(`
                "---
                name: commit
                description: Create a new commit
                disable-model-invocation: true
                ---

                Create a new commit with the changes in the git staging area, following these instructions: {{args}}
                "
            `);
    });

    it('creates claude skill', async () => {
        // Arrange
        createVirtualFile(
            'corpus/commands/commit.md',
            `
                ---
                description: Create a new commit
                ---

                Create a new commit with the changes in the git staging area, following these instructions: <arguments />
            `,
        );

        // Act
        await testCommand(InstallCommandsCommand);

        // Assert
        expect(vol.readFileSync(resolve(os.homedir(), '.claude/skills/commit/SKILL.md'), 'utf-8'))
            .toMatchInlineSnapshot(`
                "---
                name: commit
                description: Create a new commit
                disable-model-invocation: true
                ---

                Create a new commit with the changes in the git staging area, following these instructions: $ARGUMENTS
                "
            `);
    });

    it('creates an explicit-only Codex skill using the invocation message', async () => {
        const directory = resolve(os.homedir(), '.agents/skills/commit');

        createVirtualFile(
            'corpus/commands/commit.md',
            `
                ---
                description: Create a new commit
                ---

                User message: <arguments />
            `,
        );

        await testCommand(InstallCommandsCommand);

        expect(vol.readFileSync(resolve(directory, 'SKILL.md'), 'utf-8')).toMatchInlineSnapshot(`
            "---
            name: commit
            description: Create a new commit
            ---

            User message: Use any instructions the user included with this skill invocation.
            "
        `);
        expect(vol.readFileSync(resolve(directory, 'agents/openai.yaml'), 'utf-8')).toBe(
            'policy:\n  allow_implicit_invocation: false\n',
        );
    });

    it('replaces skill placeholders', async () => {
        // Arrange
        copyToVirtualFilesystem('corpus/skills/playwriter.md');
        createVirtualFile(
            'corpus/commands/debug.md',
            `
                ---
                description: Investigate a problem.
                ---

                <skills:playwriter />
            `,
        );

        // Act
        await testCommand(InstallCommandsCommand);

        // Assert
        expect(
            vol.readFileSync(resolve(os.homedir(), '.gemini/skills/debug/SKILL.md'), 'utf-8'),
        ).toContain(`Playwriter controls the user's Chrome browser via Playwright snippets`);
        expect(
            vol.readFileSync(resolve(os.homedir(), '.agents/skills/debug/SKILL.md'), 'utf-8'),
        ).toContain(`Playwriter controls the user's Chrome browser via Playwright snippets`);
        expect(
            vol.readFileSync(resolve(os.homedir(), '.claude/skills/debug/SKILL.md'), 'utf-8'),
        ).toContain(`Playwriter controls the user's Chrome browser via Playwright snippets`);
    });
});
