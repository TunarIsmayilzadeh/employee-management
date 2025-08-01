import React, { useState } from "react";
import { Button } from "primereact/button";
import Table from "../table/Table";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { useDispatch } from "react-redux";
import { createTable, fetchTable } from "../../features/tableApi";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),
  email: yup
    .string()
    .required("Email is required")
    .min(3, "Email must be at least 3 characters")
    .matches(/@/, "Email must contain '@'"),
  position: yup
    .string()
    .required("Position is required")
    .min(3, "Position must be at least 3 characters"),
});

function Home() {
  const [visible, setVisible] = useState(false);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    await dispatch(createTable(data));
    dispatch(fetchTable());
    setVisible(false);
    reset();
  };

  return (
    <div>
      <div className="title">
        <h3>Users Table</h3>
        <Button
          label="Add users"
          onClick={() => setVisible(true)}
          icon="pi pi-user"
          style={{ fontSize: "16px" }}
        />
        <Dialog
          header="Add user"
          visible={visible}
          onHide={() => setVisible(false)}
          style={{ width: "30vw" }}
          breakpoints={{ "960px": "75vw", "641px": "100vw" }}
          draggable={false}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="p-fluid form">
            <div className="field formItem">
              <label htmlFor="name">Full Name</label>
              <InputText
                id="name"
                {...register("name")}
                placeholder="Enter full name"
                className={errors.name ? "p-invalid" : ""}
              />
              {errors.name && (
                <small className="p-error">{errors.name.message}</small>
              )}
            </div>
            <div className="field formItem">
              <label htmlFor="email">Email</label>
              <InputText
                id="email"
                {...register("email")}
                placeholder="Enter email"
                className={errors.email ? "p-invalid" : ""}
              />
              {errors.email && (
                <small className="p-error">{errors.email.message}</small>
              )}
            </div>
            <div className="field formItem">
              <label htmlFor="position">Position</label>
              <InputText
                id="position"
                {...register("position")}
                placeholder="Enter position"
                 className={errors.position ? "p-invalid" : ""}
              />
              {errors.position && (
                <small className="p-error">{errors.position.message}</small>
              )}
            </div>
            <div className="btnBox">
              <Button label="Add User" type="submit" className="mt-2 btn" />
            </div>
          </form>
        </Dialog>
      </div>
      <Table />
    </div>
  );
}

export default Home;
