import { Divider, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  deleteResumeApi,
  editResumeApi,
  getAllResumeApi,
} from "../services/AllApi";
import Preview from "../components/Preview";
import { MdDeleteSweep } from "react-icons/md";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import { CgEditMarkup } from "react-icons/cg";

const History = () => {
  const [data, setData] = useState([]);
  const [editData, setEditData] = useState({
    fullName: "",
    jobTitle: "",
    jobLocation: "",
    email: "",
    phNo: "",
    gitLink: "",
    linkedinLink: "",
    portfolioLink: "",
    courseName: "",
    collegeName: "",
    university: "",
    yop: "",
    jobName: "",
    companyName: "",
    companyLocation: "",
    jobDuration: "",
    skills: [],
    summary: "",
  });

  const [skillInput, setSkillInput] = useState("");

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    getResumeDatas();
  }, []);

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const addSkill = () => {
    if (skillInput != "") {
      editData.skills.forEach((eachSkill) => {
        // console.log(each)
        if (eachSkill.toLowerCase() != skillInput.toLowerCase()) {
          setEditData({
            ...editData,
            skills: [...editData.skills, skillInput],
          });
        }
      });

      // if (editData.skills.includes(skillInput)) {
      //   alert("skill already added");
      // } else {
      //   setEditData({ ...editData, skills: [...editData.skills, skillInput] });
      // }
    }
  };

  const getResumeDatas = async () => {
    try {
      let apiResponse = await getAllResumeApi();
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
      } else {
        Swal.fire({
          title: "Failed",
          text: "somethimng went wrong while getting resume data",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "somethimng went wrong while getting resume data",
        icon: "error",
      });
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteResumeApi(id);
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Successfully Deleted",
          icon: "success",
        });
        getResumeDatas();
      } else {
        Swal.fire({
          title: "Failed",
          text: "somethimng went wrong while deleting resume data",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "somethimng went wrong while deleting resume data",
        icon: "error",
      });
    }
  };

  const onEditClick = async () => {
    try {
      let apiResponse = await editResumeApi(editData.id, editData);
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Successfully Edited",
          icon: "success",
        });
        getResumeDatas();
        handleClose();
      } else {
        Swal.fire({
          title: "Failed",
          text: "somethimng went wrong while Editing resume data",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed",
        text: "somethimng went wrong while Editing resume data",
        icon: "error",
      });
    }
  };

  return (
    <>
      <Typography variant="h3" className="text-center fw-bold my-3">
        History
      </Typography>

      {data.length > 0 ? (
        <div className="row">
          {data.map((eachResume) => (
            <div className="col-6 text-center ">
              <button
                onClick={() => onDeleteClick(eachResume.id)}
                className="btn btn-danger"
              >
                Delete <MdDeleteSweep />
              </button>
              <button
                className="btn btn-warning ms-2"
                onClick={() => {
                  setEditData(eachResume);
                  handleOpen();
                }}
              >
                Edit <CgEditMarkup />
              </button>
              <Preview resumeData={eachResume} isFromHistory={true} />
            </div>
          ))}
        </div>
      ) : (
        <Typography variant="h4" className="text-center fw-bold my-3">
          No Resume Added
        </Typography>
      )}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume
          </Typography>
          <div className="d-flex justify-content-between">
            <div>
              <TextField
                value={editData.fullName}
                onChange={(e) =>
                  setEditData({ ...editData, fullName: e.target.value })
                }
                id="filled-basic"
                label="Full Name"
                variant="filled"
              />
              <TextField
                value={editData.jobTitle}
                onChange={(e) =>
                  setEditData({ ...editData, jobTitle: e.target.value })
                }
                id="filled-basic"
                label="Job Title"
                variant="filled"
              />
              <TextField
                value={editData.jobLocation}
                onChange={(e) =>
                  setEditData({ ...editData, jobLocation: e.target.value })
                }
                id="filled-basic"
                label="Location"
                variant="filled"
              />
              <TextField
                value={editData.email}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                id="filled-basic"
                label="Email"
                variant="filled"
              />
              <TextField
                value={editData.phNo}
                onChange={(e) =>
                  setEditData({ ...editData, phNo: e.target.value })
                }
                id="filled-basic"
                label="Phone Number"
                variant="filled"
              />
              <TextField
                value={editData.gitLink}
                onChange={(e) =>
                  setEditData({ ...editData, gitLink: e.target.value })
                }
                id="filled-basic"
                label="Github Profile Link"
                variant="filled"
              />
              <TextField
                value={editData.linkedinLink}
                onChange={(e) =>
                  setEditData({ ...editData, linkedinLink: e.target.value })
                }
                id="filled-basic"
                label="Linkedin Profile Link"
                variant="filled"
              />
              <TextField
                value={editData.portfolioLink}
                onChange={(e) =>
                  setEditData({ ...editData, portfolioLink: e.target.value })
                }
                id="filled-basic"
                label="Portfolio Link"
                variant="filled"
              />
              <TextField
                value={editData.courseName}
                onChange={(e) =>
                  setEditData({ ...editData, courseName: e.target.value })
                }
                id="filled-basic"
                label="Course Name"
                variant="filled"
              />
            </div>
            <div>
              <TextField
                value={editData.collegeName}
                onChange={(e) =>
                  setEditData({ ...editData, collegeName: e.target.value })
                }
                id="filled-basic"
                label="College Name"
                variant="filled"
              />
              <TextField
                value={editData.university}
                onChange={(e) =>
                  setEditData({ ...editData, university: e.target.value })
                }
                id="filled-basic"
                label="University"
                variant="filled"
              />
              <TextField
                value={editData.yop}
                onChange={(e) =>
                  setEditData({ ...editData, yop: e.target.value })
                }
                id="filled-basic"
                label="Year of Passout"
                variant="filled"
              />
              <TextField
                value={editData.jobName}
                onChange={(e) =>
                  setEditData({ ...editData, jobName: e.target.value })
                }
                id="filled-basic"
                label="Job or Internship"
                variant="filled"
              />
              <TextField
                value={editData.companyName}
                onChange={(e) =>
                  setEditData({ ...editData, companyName: e.target.value })
                }
                id="filled-basic"
                label="Company Name"
                variant="filled"
              />
              <TextField
                value={editData.companyLocation}
                onChange={(e) =>
                  setEditData({ ...editData, companyLocation: e.target.value })
                }
                id="filled-basic"
                label="Location"
                variant="filled"
              />
              <TextField
                value={editData.jobDuration}
                onChange={(e) =>
                  setEditData({ ...editData, jobDuration: e.target.value })
                }
                id="filled-basic"
                label="Duration"
                variant="filled"
              />

              <TextField
                value={editData.summary}
                onChange={(e) =>
                  setEditData({ ...editData, summary: e.target.value })
                }
                id="filled-basic"
                label="Write a Short Summary of Yourself"
                variant="filled"
              />

              <Divider>Skills</Divider>
              {editData.skills.map((eachSkill) => (
                <Button className="m-2" variant="outlined">
                  {" "}
                  {eachSkill}{" "}
                </Button>
              ))}

              <div className="d-flex">
                <TextField
                  onChange={(e) => setSkillInput(e.target.value)}
                  id="filled-basic"
                  label="Skill"
                  variant="filled"
                />
                <Button
                  onClick={() => addSkill(skillInput)}
                  variant="contained"
                >
                  Add skill
                </Button>
              </div>
            </div>
          </div>

          <div>
            <Button onClick={handleClose} variant="outlined">
              Cancel
            </Button>
            <Button onClick={onEditClick} className="ms-3" variant="contained">
              Edit
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default History;
