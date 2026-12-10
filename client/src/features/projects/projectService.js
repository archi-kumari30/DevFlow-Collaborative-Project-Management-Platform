
import { sampleProjects } from './projectData.js';

/*
 * Temporary data source.
 *
 * The repository currently has no projects-list API endpoint.
 * This function uses sample data until the real endpoint
 * and its response format are available.
 */
export async function getProjects() {
  return sampleProjects;
}
