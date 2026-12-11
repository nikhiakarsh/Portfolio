import React, { useState, useEffect } from "react";
import { AddPostForm } from "./features/posts/AddPostForm";
import PostsList from "./features/posts/PostsList";
import SinglePostPage from "./features/posts/SinglePostPage";
import portfolio from './assets/images/p.jpg';
import check from './assets/images/check.png'
import resumeUrl from "./assets/resume.docx?url";
import { MdOutlineDone } from "react-icons/md";
import { BiLogoGmail } from "react-icons/bi";
import { Element } from "react-scroll";


function Home() {
  const [ActiveCompany, setActiveCompany] = useState<Number>(0);

  const resumeDownload = (): void => {
    window.open(resumeUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="container">
      <main>
        <section id='heroSection'>
          <div className='hero_main_container'>
            <div className="hero_sub_container">
              <div className="row">
                <div className="col">
                  <div className="hero_left_container animate__animated animate__zoomIn animate__delay-1s">
                    <div className=""><h4>Hey, I'm Akarsh</h4>
                    </div>
                    <div className="animate__animated animate__zoomIn animate__delay-2s">
                      <h2>Software <br /> Engineer III<span>.</span></h2>
                    </div>
                  </div>
                  <div className="hero_sub_info ">
                    <div className="hero_sub_info_text animate__animated animate__zoomIn animate__delay-3s">
                      <h4>A Front-End developer.</h4>
                    </div>
                    <div className="hero_sub_btn_block animate__animated animate__zoomIn animate__delay-4s">
                      <div className="">
                        <button type="submit" className="btn btn-primary home_page_get_in_touch_btn" title='Click to download resume' onClick={resumeDownload}>Download CV</button>
                      </div>
                      {/* <div className="">
                        <button type="submit" className="btn btn-primary home_page_browse_projects_btn">Download CS</button>
                      </div> */}
                    </div>

                  </div>
                </div>
                <div className="col">
                  <div className="hero_right_container">
                    <div className="hero_img_main_div">
                      <div className="hero_img_sub_div">
                        <div className="hero_img_div animate__animated animate__zoomIn animate__delay-2s">
                          <img src={portfolio} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section >

        <section id='skills'>
          <div className="">
            <div className="">
              <div className="animate__animated animate__fadeInLeft">
                <h2 className="home_page_section_headers">Skills<span>.</span></h2>
              </div>
              <div className="animate__animated animate__fadeInLeft animate__delay-1s">
                <div className="row">

                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Frontend</h5>
                      </div>
                      <div className="sub_skills">
                        <p>HMTL & CSS</p>
                        <p>JavaScript</p>
                        <p>React JS & TypeScript</p>
                        <p>Redux Toolkit</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Backend</h5>
                      </div>
                      <div className="sub_skills">
                        <p>Node Js - Express</p>
                        <p>MySQL</p>
                        <p>REST APIs</p>
                        <p>Okta OAuth 2.0</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Cloud & Automation</h5>
                      </div>
                      <div className="sub_skills">
                        <p>Azure - API Management, App Services, Key Vault, Logic Apps</p>
                        <p>Power Automate</p>
                        <p>Github Copilot</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Certificates</h5>
                      </div>
                      <div className="sub_skills">
                        <p>AZ - 900</p>
                        <p>PL - 900</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section >

        <section id='experience'>
          <div className="experience">
            <div className="">
              <div className="animate__animated animate__fadeInLeft">
                <h2 className="home_page_section_headers">Experience<span>.</span></h2>
              </div>
              <div className="experience_content_block">
                <div className="row">
                  <div className="col-5">
                    <div className="exp_companies_list animate__animated animate__fadeInLeft animate__delay-1s">
                      <div className="exp_company_block" onClick={(e) => setActiveCompany(0)}>
                        <div className={ActiveCompany === 0 ? "active_border exp_company_left_border" : "exp_company_left_border"}></div>
                        <div className="exp_company_name">
                          <p>NDS InfoTech LTD</p>
                        </div>
                      </div>
                      <div className="exp_company_block" onClick={(e) => setActiveCompany(1)}>
                        <div className={ActiveCompany === 1 ? "active_border exp_company_left_border" : "exp_company_left_border"}></div>
                        <div className="exp_company_name">
                          <p >Ultimez Technologies PVT LTD</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-7">
                    <div className="milestones animate__animated animate__fadeInRight animate__delay-2s">
                      {
                        ActiveCompany === 0 && (
                          <div className="">
                            <div className="exp_title_block ">
                              <div className="exp_designation">
                                <h2>Software Engineer III - <span>NDS InfoTech LTD</span></h2>
                              </div>
                              <div className="exp_date_of_joining_till_present">
                                <p>June 2022 - Nov 2026</p>
                              </div>
                            </div>
                            <div className="exp_skills_block">
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Architected and delivered scalable React JS and TypeScript single-page applications (SPAs), collaborating with cross-functional product and backend teams to translate complex business requirements into modular frontend solutions.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Engineered a centralized library of <b>50+</b> reusable, modular React UI components, standardizing cross-platform UI consistency and reducing frontend development cycles by <b>25%</b> across product teams.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Reduced application latency by <b>70%</b> by profiling runtime bottlenecks through deep-dive code analysis and optimizing component rendering and data flows.
                                    Configured Microsoft Azure API Management (APIM) inbound/outbound policies, user-based rate limiting, App Services, and Key Vault to ensure secure API communication and credential management.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Streamlined enterprise workflows by building Azure Logic Apps, integrating with React frontends and Okta authentication, and automating manual processes with Power Automate.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Resolved critical security vulnerabilities across frontend and API layers while leading root-cause troubleshooting for production end-user issues.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Mentored junior developers on React.js best practices and conducted rigorous code reviews, improving code quality and accelerating developer onboarding by <b>20%</b>.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      }
                      {
                        ActiveCompany === 1 && (
                          <div className="">
                            <div className="exp_title_block">
                              <div className="exp_designation">
                                <h2>Junior Software Developer - <span>Ultimez Technology</span></h2>
                              </div>
                              <div className="exp_date_of_joining_till_present"><p>August 2020 - June 2022</p></div>
                            </div>
                            <div className="exp_skills_block">
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Built responsive, cross-browser web interfaces using React.js, React Router, JavaScript (ES6+), HTML5, and CSS3, improving client-side route management and component reusability.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Improved production Lighthouse scores and reduced Cumulative Layout Shift (CLS) by implementing lazy loading, image compression, and CDN asset delivery.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Developed hybrid mobile applications using the Ionic Framework and managed Android Studio release builds, including APK generation, splash screens, and custom app icons.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section >
        <section id='mystory'>
          <div className="">
            <div className="myStory_section">
              <div className="myStory_section_title_block animate__animated animate__fadeInRight">
                <h2 className="home_page_section_headers">My Story<span>.</span></h2>
              </div>
              <div className="myStory_section_title_paragraph animate__animated animate__fadeInRight animate__delay-1s">
                <p>Senior Frontend Engineer (Software Engineer III) with 6 years of experience architecting, scaling, and optimizing enterprise web applications using React JS, TypeScript, and Node.js.</p>
                <p>Proven track record of building shared UI component libraries, reducing application latency by 70%, implementing Okta OAuth/RBAC security, and integrating Microsoft Azure cloud services.</p>
                <p>Immediate joiner seeking Front-End / Software Engineering roles❣️</p>
              </div>
            </div>
          </div>
        </section >
      </main>
    </div>
  )
}

export default Home