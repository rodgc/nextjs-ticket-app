"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const startingTicketData = {
  title: "",
  description: "",
  priority: 1,
  progress: 0,
  status: "Not Started",
  category: "Hardware  Problem",
};

const TicketForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState(startingTicketData);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await fetch("/api/Tickets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      throw new Error("Failed to create ticket");
    }

    router.refresh();
    router.push("/");
  };

  return (
    <div className="flex justify-center">
      <form
        className="flex flex-col gap-3 w-1/2"
        method="post"
        onSubmit={handleSubmit}
      >
        <h3>Create Your Ticket</h3>
        <label>Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          required={true}
        />
        <label>Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={5}
          required={true}
        />
        <label>Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required={true}
        >
          <option value="Hardware Problem">Hardware Problem</option>
          <option value="Software Problem">Software Problem</option>
          <option value="Network Problem">Network Problem</option>
          <option value="Project">Project</option>
          <option value="Other">Other</option>
        </select>
        <label>Priority</label>
        <div>
          <input
            id="priority-1"
            type="radio"
            name="priority"
            value={1}
            checked={formData.priority == 1}
            onChange={handleChange}
          />
          <label htmlFor="priority-1">Low</label>
          <input
            id="priority-2"
            type="radio"
            name="priority"
            value={2}
            checked={formData.priority == 2}
            onChange={handleChange}
          />
          <label htmlFor="priority-2">Medium</label>
          <input
            id="priority-3"
            type="radio"
            name="priority"
            value={3}
            checked={formData.priority == 3}
            onChange={handleChange}
          />
          <label htmlFor="priority-3">High</label>
          <input
            id="priority-4"
            type="radio"
            name="priority"
            value={4}
            checked={formData.priority == 4}
            onChange={handleChange}
          />
          <label htmlFor="priority-4">Urgent</label>
          <input
            id="priority-5"
            type="radio"
            name="priority"
            value={5}
            checked={formData.priority == 5}
            onChange={handleChange}
          />
          <label htmlFor="priority-5">Critical</label>
        </div>
        <label>Progress</label>
        <input
          id="progress"
          name="progress"
          type="range"
          min="0"
          max="100"
          value={formData.progress}
          onChange={handleChange}
          required={true}
        />
        <label>Status </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          required={true}
        >
          <option value="not started">Not Started</option>
          <option value="in progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <input type="submit" className="btn" value="Create Ticket" />
      </form>
    </div>
  );
};

export default TicketForm;
