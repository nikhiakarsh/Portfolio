import React from 'react';
import { BiLogoGmail } from "react-icons/bi";
import { FaLinkedinIn } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";

function Footer() {
    return (
        <div className="footer">
            <div className="container animate__animated animate__slideInUp">
                <div className="footer_get_touch text-center ">
                    <h5>Get in Touch:</h5>
                </div>
                <div className="footer_icon_block">
                    <div className="row">
                        <div className="col">
                            <div className="footer_div">
                                <div className="footer_icon">
                                    <BiLogoGmail />
                                </div>
                                <div className="footer_icon_text ">
                                    <p>nikhiakarsh@gmail.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="footer_div">
                                <div className="footer_icon">
                                    <FaLinkedinIn />
                                </div>
                                <div className="footer_icon_text">
                                    <a href='https://www.linkedin.com/in/akarsh-bendigeri-9a7615130' target='_blank'>Linked Profile</a>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="footer_div">
                                <div className="footer_icon">
                                    <BiSolidPhoneCall />
                                </div>
                                <div className="footer_icon_text">
                                    <p>+918073682720</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer