
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest';

import {
  render,
  screen,
  cleanup,
} from '@testing-library/react';

import { MemoryRouter } from 'react-router-dom';
import ProjectsPage from '../../pages/ProjectsPage';
import { getProjects } from './projectService';

vi.mock('./projectService', () => ({
  getProjects: vi.fn(),
}));

describe('ProjectsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('displays loading state', () => {
    getProjects.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays projects when data is available', async () => {
    getProjects.mockResolvedValue([
      {
        id: '1',
        name: 'Test Project',
        description: 'Project description',
        status: 'ACTIVE',
        createdAt: '2026-12-10T10:00:00.000Z',
      },
    ]);

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText('Test Project')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Project description')
    ).toBeInTheDocument();
  });

  it('displays empty state when no projects exist', async () => {
    getProjects.mockResolvedValue([]);

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('heading', {
        name: 'No projects found',
      })
    ).toBeInTheDocument();
  });

  it('handles an invalid response', async () => {
    getProjects.mockResolvedValue(null);

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/unable to load projects/i)
    ).toBeInTheDocument();
  });
});
