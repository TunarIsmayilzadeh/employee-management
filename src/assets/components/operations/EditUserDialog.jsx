import React, { useEffect } from "react";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { confirmDialog } from "primereact/confirmdialog";
import { ConfirmDialog } from "primereact/confirmdialog";

function EditUserDialog({ visible, onHide, user, onSubmit }) {
  const validationSchema = yup.object().shape({
    name: yup
      .string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters"),

    email: yup
      .string()
      .required("Email is required")
      .email("Invalid email format"),

    position: yup
      .string()
      .required("Position is required")
      .min(3, "Position must be at least 3 characters"),
  });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  useEffect(() => {
    if (user) {
      setValue("name", user.name);
      setValue("email", user.email);
      setValue("position", user.position);
    }
  }, [user, setValue]);

  const handleFormSubmit = (data) => {
    onSubmit({ ...user, ...data });
    reset();
  };

  return (
    <Dialog
      header="Edit User"
      visible={visible}
      onHide={() => {
        reset();
        onHide();
      }}
      style={{ width: "30vw" }}
      breakpoints={{ "960px": "75vw", "641px": "100vw" }}
      draggable={false}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="p-fluid form">
        <div className="field formItem mb-3">
          <label htmlFor="name">Full Name</label>
          <InputText
            id="name"
            {...register("name", {
              required: "Name is required",
              minLength: { value: 3, message: "Minimum 3 characters" },
            })}
            placeholder="Enter full name"
            className={errors.name ? "p-invalid" : ""}
          />
          {errors.name && (
            <small className="p-error">{errors.name.message}</small>
          )}
        </div>

        <div className="field formItem mb-3">
          <label htmlFor="email">Email</label>
          <InputText
            id="email"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/, message: "Invalid email format" },
            })}
            placeholder="Enter email"
            className={errors.email ? "p-invalid" : ""}
          />
          {errors.email && (
            <small className="p-error">{errors.email.message}</small>
          )}
        </div>

        <div className="field formItem mb-3">
          <label htmlFor="position">Position</label>
          <InputText
            id="position"
            {...register("position", {
              required: "Position is required",
              minLength: { value: 3, message: "Minimum 3 characters" },
            })}
            placeholder="Enter position"
            className={errors.position ? "p-invalid" : ""}
          />
          {errors.position && (
            <small className="p-error">{errors.position.message}</small>
          )}
        </div>

        <div className="btnBox text-right">
          <Button label="Update User" type="submit" className="mt-2 btn" />
        </div>
      </form>
    </Dialog>
  );
}

export default EditUserDialog;
