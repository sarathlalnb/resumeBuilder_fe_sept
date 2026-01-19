import { Button, Typography } from "@mui/material";
import React from "react";
import Card from "@mui/material/Card";
import { TbFileFunction } from "react-icons/tb";
import { FaFileCode, FaFileDownload } from "react-icons/fa";
import { Link } from "react-router-dom";

const ResumeGenerator = () => {
  return (
    <div className="text-center">
      <Typography sx={{ mt: "100px", fontWeight: "bold" }} variant="h5">
        Create a job-winning Resume in minutes
      </Typography>

      <div className="d-flex justify-content-evenly mt-5 fw-bold">
        <Card className="shadow w-25 p-4" variant="outlined">
          <div className="text-center">
            <FaFileCode className="fs-1 text-primary mb-3" />
            <Typography variant="h6">Add your information</Typography>
            <Typography variant="p">
              {" "}
              Add pre-written examples to each section
            </Typography>
            <Typography variant="h6">Step 1</Typography>
          </div>
        </Card>

        <Card className="shadow w-25 " variant="outlined">
          <div className="text-center p-5">
            <FaFileDownload className="fs-1 text-danger mb-3" />
            <Typography variant="h6">Download your Resume</Typography>
            <Typography variant="p"> Download and start applying</Typography>
            <Typography variant="h6">Step 2</Typography>
          </div>
        </Card>
      </div>
      <div className="text-center mt-5">
        <Link to={"/form"}>
          <Button variant="contained"> Let's Start</Button>
        </Link>
      </div>
    </div>
  );
};

export default ResumeGenerator;
