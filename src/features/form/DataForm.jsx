import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { addEntry } from '../table/tableSlice'
import { useState } from 'react'

/**
 * DataForm — A form to add new employee entries to the table.
 * Uses React Hook Form for form state management and validation.
 * Each input field corresponds to a column in the table.
 */
function DataForm() {
    const dispatch = useDispatch()
    const [showSuccess, setShowSuccess] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        mode: 'onSubmit',
    })

    /**
     * On valid form submission: dispatch addEntry to Redux,
     * show success message briefly, then reset the form.
     */
    function onSubmit(data) {
        // Convert salary to a number
        const formattedData = {
            ...data,
            salary: Number(data.salary),
        }

        dispatch(addEntry(formattedData))
        reset()
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 3000)
    }

    return (
        <div className="form-section">
            <h2 className="form-title">Add New Employee</h2>

            {showSuccess && (
                <div className="success-message" role="alert">
                    ✅ Employee added successfully! Check the table above.
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="data-form" id="add-employee-form" noValidate>
                {/* Name */}
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Enter full name"
                        className={errors.name ? 'input-error' : ''}
                        {...register('name', {
                            required: 'Name is required',
                            minLength: { value: 2, message: 'Name must be at least 2 characters' },
                            maxLength: { value: 50, message: 'Name must be less than 50 characters' },
                        })}
                    />
                    {errors.name && <span className="error-text">{errors.name.message}</span>}
                </div>

                {/* Email */}
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter email address"
                        className={errors.email ? 'input-error' : ''}
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Please enter a valid email address',
                            },
                        })}
                    />
                    {errors.email && <span className="error-text">{errors.email.message}</span>}
                </div>

                {/* Role */}
                <div className="form-group">
                    <label htmlFor="role">Role</label>
                    <input
                        type="text"
                        id="role"
                        placeholder="e.g. Frontend Developer"
                        className={errors.role ? 'input-error' : ''}
                        {...register('role', {
                            required: 'Role is required',
                            minLength: { value: 2, message: 'Role must be at least 2 characters' },
                        })}
                    />
                    {errors.role && <span className="error-text">{errors.role.message}</span>}
                </div>

                {/* Department */}
                <div className="form-group">
                    <label htmlFor="department">Department</label>
                    <input
                        type="text"
                        id="department"
                        placeholder="e.g. Engineering"
                        className={errors.department ? 'input-error' : ''}
                        {...register('department', {
                            required: 'Department is required',
                        })}
                    />
                    {errors.department && (
                        <span className="error-text">{errors.department.message}</span>
                    )}
                </div>

                {/* Salary */}
                <div className="form-group">
                    <label htmlFor="salary">Salary (₹)</label>
                    <input
                        type="number"
                        id="salary"
                        placeholder="e.g. 85000"
                        className={errors.salary ? 'input-error' : ''}
                        {...register('salary', {
                            required: 'Salary is required',
                            min: { value: 1, message: 'Salary must be a positive number' },
                            max: { value: 10000000, message: 'Salary seems unrealistically high' },
                        })}
                    />
                    {errors.salary && <span className="error-text">{errors.salary.message}</span>}
                </div>

                {/* Join Date */}
                <div className="form-group">
                    <label htmlFor="joinDate">Join Date</label>
                    <input
                        type="date"
                        id="joinDate"
                        className={errors.joinDate ? 'input-error' : ''}
                        {...register('joinDate', {
                            required: 'Join date is required',
                        })}
                    />
                    {errors.joinDate && (
                        <span className="error-text">{errors.joinDate.message}</span>
                    )}
                </div>

                {/* Status */}
                <div className="form-group">
                    <label htmlFor="status">Status</label>
                    <select
                        id="status"
                        className={errors.status ? 'input-error' : ''}
                        {...register('status', {
                            required: 'Status is required',
                        })}
                        defaultValue=""
                    >
                        <option value="" disabled>
                            Select status
                        </option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                    {errors.status && <span className="error-text">{errors.status.message}</span>}
                </div>

                <button type="submit" className="submit-btn" id="submit-employee">
                    ➕ Add Employee
                </button>
            </form>
        </div>
    )
}

export default DataForm
