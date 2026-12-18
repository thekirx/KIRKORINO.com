import { useState } from 'react'
import { primaryFeatureCount, type Project } from '../content/projects'
import { ArrowIcon } from './ArrowIcon'

interface ProjectFeatureProps {
  project: Project
  index: number
}

export function ProjectFeature({ project, index }: ProjectFeatureProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article
      id={`project-${project.slug}`}
      className={`project-story project-story-${project.slug} ${index < primaryFeatureCount ? 'project-story-primary' : 'project-story-continuation'}`}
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
          View live project <ArrowIcon />
        </a>
      </div>
      <a className="story-media" data-reveal href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} website`}>
        {imageFailed || !project.preview ? (
          <div className={`preview-fallback preview-fallback-${(index % 6) + 1}`} role="img" aria-label={project.previewAlt}>
            <span>{project.name}</span>
          </div>
        ) : (
          <img
            className={`project-image project-image-${project.slug}`}
            data-parallax=""
            src={project.preview}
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
