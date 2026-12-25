import { useState } from 'react'
import { previewSource, previewSrcSet, primaryFeatureCount, type Project } from '../content/projects'
import { ArrowIcon } from './ArrowIcon'

interface ProjectFeatureProps {
  project: Project
  index: number
}

/** Projects on a deep background, where the header switches to its dark material. */
const darkProjects = new Set(['casa-uno-villas', 'bahay-ni', 'pasan-film', 'tela-park', 'oasis-pickleball'])

export function ProjectFeature({ project, index }: ProjectFeatureProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article
      id={`project-${project.slug}`}
      className={`project-story project-story-${project.slug} ${index < primaryFeatureCount ? 'project-story-primary' : 'project-story-continuation'}`}
      data-tone={darkProjects.has(project.slug) ? 'dark' : undefined}
      data-testid="featured-project"
    >
      <div className="story-copy" data-reveal>
        <p className="story-kicker">{String(index + 1).padStart(2, '0')} / {project.category}</p>
        <h3>{project.featureHeadline ?? project.name}</h3>
        <p className="story-summary">{project.featureSummary ?? project.description}</p>
        <a
          className="story-link"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.name} live`}
        >
          View live project <ArrowIcon direction="external" />
        </a>
      </div>
      <a className={`story-media${project.isCapture ? ' is-capture' : ''}`} data-reveal href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} website`}>
        {imageFailed || !project.preview ? (
          <div className={`preview-fallback preview-fallback-${(index % 6) + 1}`} role="img" aria-label={project.previewAlt}>
            <span>{project.name}</span>
          </div>
        ) : (
          <img
            className={`project-image project-image-${project.slug}`}
            data-parallax={project.isCapture ? undefined : ''}
            src={previewSource(project.slug, 1600)}
            srcSet={previewSrcSet(project)}
            sizes={index < primaryFeatureCount ? '(max-width: 900px) 100vw, 60vw' : '(max-width: 700px) 100vw, 33vw'}
            alt={project.previewAlt}
            width={project.previewWidth}
            height={project.previewHeight}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
      </a>
    </article>
  )
}
