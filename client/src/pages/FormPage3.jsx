import Input from '../components/commens/Input';
import Textarea from '../components/commens/TextArea';
import Select from '../components/commens/Select';
import RadioGroup from '../components/commens/RadioGroup';
import Checkbox from '../components/commens/CheckBox';
import Button from '../components/commens/Button';
import { ChevronLeft, Check, X } from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const FormPage3 = ({onSubmit ,onBack }) => {
  const formSchema = z.object({
    skills: z.array(z.string().min(1, 'Skill cannot be empty')).min(1, 'At least one skill is required'),
    projects: z.array(
      z.object({
        name: z.string().min(1, 'Project name is required'),
        description: z.string().optional(),
        url: z.string().url('Invalid URL').optional().or(z.literal('')),
      })
    ),
    workMode: z.enum(['remote', 'hybrid', 'onsite'], {
      errorMap: () => ({ message: 'Please select a work mode' }),
    }),
    availability: z.enum(['immediate', '2-weeks', '1-month', 'not-looking'], {
      errorMap: () => ({ message: 'Please select your availability' }),
    }),
    notes: z.string().optional(),
    certification: z.boolean().refine(val => val === true, {
      message: 'You must certify that the information is accurate',
    }),
  });

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skills: [''],
      projects: [{ name: '', description: '', url: '' }],
    },
  });

  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({
    control,
    name: 'skills',
  });

  const { fields: projectFields, append: appendProject, remove: removeProject } = useFieldArray({
    control,
    name: 'projects',
  });

  console.log('errors outside:', errors);



  return (
    <div className="form-page">
      <div className="form-header">
        <h1 className="form-title">Skills & Projects</h1>
        <p className="form-subtitle">Showcase your skills and highlight your best projects.</p>
      </div>

      <form className="form-content" onSubmit={handleSubmit(onSubmit)}>
        {/* Skills Section */}
        <div className="dynamic-section">
          <div className="section-header">
            <label className="form-label">
              Skills <span className="required">*</span>
            </label>
            <Button variant="ghost" type="button" onClick={() => appendSkill('')}>
              + Add Skill
            </Button>
          </div>

          {skillFields.map((skill, index) => (
            <div key={skill.id} className="dynamic-field">
              <Input
                label={`Skill ${index + 1}`}
                register={register}
                name={`skills.${index}`}
                placeholder="e.g., React, Python, Project Management"
                error={errors.skills?.[index]?.message}
              />
              {skillFields.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="remove-btn"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          ))}
          {errors.skills?.message && (
            <span className="error-message">{errors.skills.message}</span>
          )}
        </div>

        {/* Projects Section */}
        <div className="dynamic-section">
          <div className="section-header">
            <label className="form-label">Projects</label>
            <Button variant="ghost" type="button" onClick={() => appendProject({ name: '', description: '', url: '' })}>
              + Add Project
            </Button>
          </div>

          {projectFields.map((project, index) => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>Project {index + 1}</h3>
                {projectFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeProject(index)}
                    className="remove-btn"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              <Input
                label="Project Name"
                register={register}
                name={`projects.${index}.name`}
                placeholder="Enter project name"
                error={errors.projects?.[index]?.name?.message}
              />

              <Textarea
                register={register}
                label="Description"
                name={`projects.${index}.description`}
                placeholder="Describe the project and your role..."
                rows={3}
                error={errors.projects?.[index]?.description?.message}
              />

              <Input
                register={register}
                label="Project URL"
                name={`projects.${index}.url`}
                type="url"
                placeholder="https://project-url.com"
                error={errors.projects?.[index]?.url?.message}
              />
            </div>
          ))}
        </div>

        <Select
          register={register}
          label="Preferred Work Mode"
          name="workMode"
          placeholder="Select your preference"
          options={[
            { value: 'remote', label: 'Remote' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'onsite', label: 'On-site' },
          ]}
          required
          error={errors.workMode?.message}
        />

        <RadioGroup
          label="Availability"
          register={register}
          name="availability"
          options={[
            { value: 'immediate', label: 'Available Immediately' },
            { value: '2-weeks', label: 'Within 2 weeks' },
            { value: '1-month', label: 'Within 1 month' },
            { value: 'not-looking', label: 'Not actively looking' },
          ]}
          required
          error={errors.availability?.message}
        />

        <Textarea
          register={register}
          label="Additional Notes"
          name="notes"
          placeholder="Any additional information you'd like to share..."
          rows={4}
          error={errors.notes?.message}
        />

        <Checkbox
          register={register}
          label="I certify that all information provided is accurate and complete"
          name="certification"
          error={errors.certification?.message}
        />

        <div className="form-actions">
          <Button variant="secondary" onClick={onBack}>
            <ChevronLeft size={20} /> Back
          </Button>
          <Button variant="success" type="submit">
            <Check size={20} /> Submit Application
          </Button>
        </div>
      </form>
    </div>
  );
};

export default FormPage3;