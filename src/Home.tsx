import React, { useState, useEffect } from "react";
import { AddPostForm } from "./features/posts/AddPostForm";
import PostsList from "./features/posts/PostsList";
import SinglePostPage from "./features/posts/SinglePostPage";
import portfolio from './assets/images/portfolio.avif';
import check from './assets/images/check.png'
import { MdOutlineDone } from "react-icons/md";
import { BiLogoGmail } from "react-icons/bi";
import { Element } from "react-scroll";


function Home() {
  const [ActiveCompany, setActiveCompany] = useState<Number>(0);

  const resumeDownload = (): void => {
    const fileUrl = "";
    const newTab = window.open(fileUrl, '_blank');
    if (newTab) {
      newTab.focus();
    } else {
      alert('Please allow popups for this site.');
    }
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
                      <h2>React JS <br /> Developer<span>.</span></h2>
                    </div>
                  </div>
                  <div className="hero_sub_info ">
                    <div className="hero_sub_info_text animate__animated animate__zoomIn animate__delay-3s">
                      <h4>I'm a frontend developer, I'll help you build beautiful websites your users will love</h4>
                    </div>
                    <div className="hero_sub_btn_block animate__animated animate__zoomIn animate__delay-4s">
                      <div className="">
                        <button type="submit" className="btn btn-primary home_page_get_in_touch_btn" title='Click to download resume' onClick={resumeDownload}>Download Resume</button>
                      </div>
                      {/* <div className="">
                        <button type="submit" className="btn btn-primary home_page_browse_projects_btn">Download Resume</button>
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
                                <h2>Associate Software Developer - <span>NDS InfoTech LTD</span></h2>
                              </div>
                              <div className="exp_date_of_joining_till_present">
                                <p>June 2022 - Present</p>
                              </div>
                            </div>
                            <div className="exp_skills_block">
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Collaborated with cross-functional teams including stakeholders and business analysts to gather and
                                    translate business requirements into scalable React.js solutions.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Designed and developed reusable, modular React components to improve UI consistency and code
                                    maintainability across applications.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Improved application performance by identifying bottlenecks through profiling tools and applying code
                                    refactoring, resulting in faster load times.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Implemented Azure CI/CD pipelines for automated build, testing, and deployment, improving
                                    development efficiency and reducing manual errors.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Integrated RESTful APIs via Azure API Gateway with robust JSON data handling and CRUD operations
                                    connected to SQL Server backends.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Spearheaded the adoption of Microsoft Azure services including App Services and Power Automate to
                                    automate workflows and streamline cloud-based deployments.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Mentored junior developers in React.js best practices, code reviews, and debugging, contributing to
                                    faster onboarding and consistent code quality.</p>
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
                                <h2>Associate UI Developer - <span>Ultimez Technologies PVT LTD</span></h2>
                              </div>
                              <div className="exp_date_of_joining_till_present"><p>August 2020 - June 2022</p></div>
                            </div>
                            <div className="exp_skills_block">
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Built dynamic and interactive web interfaces using HTML5, CSS3, and modern JavaScript (ES6+),
                                    NPM packages ensuring cross-browser compatibility and responsiveness.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Developed scalable single-page applications using React.js and React Router, improving route
                                    management and component reusability.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Designed responsive UIs with custom CSS animations, contributing to engaging user experiences
                                    across mobile and desktop platforms.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Improved production performance metrics by optimizing Lighthouse scores, reducing content layout shifts
                                    (CLS), and implementing lazy loading, CDN delivery, and image compression.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Developed hybrid mobile applications using the Ionic Framework, implementing UI components like
                                    headers, footers, and side menus for a native-like experience.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Managed mobile app builds through Android Studio, including APK generation, splash screen
                                    configuration, and custom app icon setup.</p>
                                </div>
                              </div>
                              <div className="exp_skill">
                                <div className="exp_tick">
                                  <img src={check} />
                                </div>
                                <div className="exp_skill_text">
                                  <p>Used Git and GitHub for version control, supporting collaborative development and ensuring a clean,
                                    auditable codebase.</p>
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
                        <p>HMTL 5</p>
                        <p>CSS 3</p>
                        <p>Javascript</p>
                        <p>React JS & Redux</p>
                        <p>Typescript</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Backend</h5>
                      </div>
                      <div className="sub_skills">
                        <p>Node Js</p>
                        <p>MySQL</p>
                        <p>Azure Web Apps</p>
                        <p>Azure Logic Apps</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Soft Skills</h5>
                      </div>
                      <div className="sub_skills">
                        <p>Effective communication</p>
                        <p>Collaboration</p>
                        <p>Commitment</p>
                        <p>Leadership</p>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="">
                      <div className="skill_header">
                        <h5>Certificates</h5>
                      </div>
                      <div className="sub_skills">
                        <p>PL - 900</p>
                        <p>Python</p>
                      </div>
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
                <p>My journey as a front-end developer started back in 2010, working as a freelancer for clients all over the world for several years.</p>
                <p>After some exciting months of work at Webflow, I decided to transition to Stripe, where I returned what I love: front-end development. </p>
                <p>My success quickly compounded I started receiving job offers from the biggest names in the industry.</p>
                <p>All these opportunities led me to travel the world. Eventually, however, I decided to settle down for a more calm and simple routine, and I'm now working at Apple. And you know what? I love what I do! ❣️</p>
              </div>
            </div>
          </div>
        </section >
      </main>
      {/* <div className="row">
        <div className="col-5">
          <AddPostForm />
        </div>
        <div className="col-7">
          <PostsList />
        </div>
      </div> */}
    </div>
  )
}

export default Home