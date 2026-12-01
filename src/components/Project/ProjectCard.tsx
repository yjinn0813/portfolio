/* 프로젝트 카드 컴포넌트 */

import React from 'react';
import { ProjectItem } from '../../types/projects';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

// swiper slide
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface ProjectCardProps {
  project: ProjectItem;
  onClose: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClose }) => {
  const images = import.meta.glob('../../assets/projects/**/*.png', { eager: true, import: 'default' });

  const getImage = (type: string, imageName: string) => {
    const path = `../../assets/projects/${type}/${imageName}`;
    return (images as Record<string, string>)[path] || null;
  };

  const toBrTag = (text?: string) => {
    if (!text) return null;
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        <br />
      </React.Fragment>
    ));
  };

  const renderLinkIcon = (label: string) => {
    switch (label) {
      case "README":
        return <GitHubIcon 
            sx={{ fontSize: 17, margin: '0 4px 0 0', }} 
            aria-hidden="true" 
          />;
      case "Website":
        return <OpenInNewIcon 
            sx={{ fontSize: 17, margin: '0 4px 0 0', }} 
            aria-hidden="true"
          />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="terminal-header">
        <div className="dots">
          <span className="dot red modal-close"
            onClick={onClose}
            role="button"
            aria-label="Close modal"
          />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="terminal-title">{project.title}</div>
      </div>
      <div className='terminal-body'>
        {project.image && (
          <Swiper
            spaceBetween={20}
            navigation
            pagination={{ clickable: true }}
            modules={[Navigation, Pagination]}
            className="mySwiper"
            style={{ width:'100%', maxWidth:'900px' }}
          >
            {project.image.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="img-wrap">
                  <img
                    src={getImage(project.type, img)}
                    alt={`${project.title} - ${index + 1}`}
                    className="pj-image"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        <div className="pj-info">
          <span className={`pj-badge ${project.type}`}>
            {project.type.toUpperCase()}
          </span>
          <p className="pj-item-title">{project.title}</p>
          <div className="pj-descript">{toBrTag(project.descript)}</div>

          <div className="pj-date">
            <span className="pj-info-title">기간</span>
            <span className="pj-info-value">{toBrTag(project.peroid)}</span>
          </div>

          <div className="pj-team">
            <span className="pj-info-title">인원</span>
            <span className="pj-info-value">{project.team}</span>
          </div>

          <div className="pj-skills">
            <div className="pj-info-title">사용 기술</div>
            <div className="pj-info-value">{project.skills.join(', ')}</div>
          </div>

          
          {project.role && project.role.length > 0 && (
            <div className="pj-role">
              <div className="pj-info-title">담당 역할</div>
              <div className="pj-info-value">
                {project.role.map((item, idx) => (
                  <p key={idx}>{item}</p>
                ))}
              </div>
            </div>
          )}
          
          <div className="pj-contribute">
            <div className="pj-info-title">주요 업무 및 성과</div>
            <div className="pj-info-value">
              {project.contribute.map((item, idx) => (
                <p key={idx}>{item}</p>
              ))}
            </div>
          </div>

          {/* 링크 없을 때 대비 */}
          {project.links && project.links.length > 0 && (
            <div className="pj-link">
              {project.links.map((link) => (
                <button
                  key={link.label}
                  className="openlink"
                  onClick={() =>
                    window.open(link.url, '_blank')
                  }
                >
                  {renderLinkIcon(link.label)}
                  <span>{link.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProjectCard;