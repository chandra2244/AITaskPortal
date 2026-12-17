import { useState } from "react"
import { createTask } from "../services/taskService"

function TaskForm() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "TODO"
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    if (!formData.title.trim() || !formData.description.trim()) {

      alert("Please enter task title and description")

      return
    }

    try {

      setLoading(true)

      await createTask(formData)

      alert("Task created successfully! AI analyzed your task.")

      window.location.reload()

    } catch (error) {

      console.error(error)

      alert("Task Creation Failed")

    } finally {

      setLoading(false)
    }
  }

  return (

    <div className="bg-white p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-2 text-blue-600">
        Create Task
      </h2>

      <p className="text-gray-500 text-sm mb-5">
        🤖 AI will automatically analyze your task
      </p>

      <form
        className="space-y-4"
        onSubmit={handleSubmit}
      >

        {/* TITLE */}

        <input
          type="text"
          name="title"
          value={formData.title}
          placeholder="Task Title"
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />


        {/* DESCRIPTION */}

        <textarea
          name="description"
          value={formData.description}
          placeholder="Describe your task..."
          className="w-full border p-3 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />


        {/* STATUS */}

        <select
          name="status"
          value={formData.status}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        >

          <option value="TODO">
            TODO
          </option>

          <option value="IN_PROGRESS">
            IN PROGRESS
          </option>

          <option value="DONE">
            DONE
          </option>

        </select>


        {/* AI INFORMATION */}

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">

          <div className="flex items-center gap-2">

            <span className="text-xl">
              🤖
            </span>

            <div>

              <p className="font-semibold text-blue-700">
                AI Task Analysis
              </p>

              <p className="text-sm text-blue-600">
                Priority, category, complexity and effort will be automatically determined by AI.
              </p>

            </div>

          </div>

        </div>


        {/* BUTTON */}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-3 rounded-lg font-semibold transition"
        >

          {loading
            ? "🤖 AI Analyzing..."
            : "Create Task"
          }

        </button>

      </form>

    </div>

  )
}

export default TaskForm