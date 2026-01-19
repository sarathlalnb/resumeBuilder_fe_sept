import React from "react";
import "./Home.css";
import { Typography } from "@mui/material";
import { IoCheckmarkDone } from "react-icons/io5";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <section
        id="bg"
        className="d-flex justify-content-center align-items-center"
      >
        <div className="box rounded border text-center">
          <Typography
            variant="h5"
            className="text-center mt-4 text-dark"
            component={"h1"}
          >
            Designed to get hired.
            <IoCheckmarkDone />
          </Typography>
          <Typography
            variant="h5"
            className="text-center mt-2 text-dark"
            component={"h1"}
          >
            Your skills, your story, your next job — all in one.
          </Typography>

          <Link to={'/resumeGen'} className="btn btn-primary mt-3">Make Your Resume</Link>
        </div>
      </section>

      <div>
        <Typography variant="h5" className="text-center mt-2" component={"h1"}>
          Tools
        </Typography>

        <div className="row text-center">
          <div className="col">
            <Typography
              variant="h5"
              className="text-center mt-2"
              component={"h1"}
            >
              Resume
            </Typography>

            <Typography
              variant="p"
              className="text-justify mt-1"
              component={"p"}
            >
              Create unlimited new resumes and easily edit them afterwards.
            </Typography>

            <Typography
              variant="h5"
              className="text-center mt-2"
              component={"h1"}
            >
              Cover Letters
            </Typography>

            <Typography
              variant="p"
              className="text-justify mt-1"
              component={"p"}
            >
              Easily write professional cover letters.
            </Typography>

            <Typography
              variant="h5"
              className="text-center mt-2"
              component={"h1"}
            >
              Jobs
            </Typography>

            <Typography
              variant="p"
              className="text-justify mt-1"
              component={"p"}
            >
              Automatically receive new and relevant job postings.
            </Typography>

            <Typography
              variant="h5"
              className="text-center mt-2"
              component={"h1"}
            >
              Applications
            </Typography>

            <Typography
              variant="p"
              className="text-justify mt-1"
              component={"p"}
            >
              Effortlessly manage and track your job applications in an
              organized manner.
            </Typography>
          </div>

          <div className="col">
            <img
              className="img-fluid w-50"
              src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
              alt=""
            />
          </div>
        </div>
      </div>

      <div id="bg2">

      </div>

       <section>
                <div className="row p-5">
                    <h3 className='text-center my-3'>Testimony</h3>
                    <div className="col-12 col-md-6">
                        <h4>Trusted by professionals worldwide.</h4>
                        <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
                        <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
                        <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="row">
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
                            </div>
                        </div>
                        <div className="row my-3">
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png" alt="" />
                            </div>
                            <div className="col-3">
                                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    </div>
  );
};

export default Home;
