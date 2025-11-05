import Input from "../components/commens/Input";
import Select from "../components/commens/Select";
import Textarea from "../components/commens/TextArea";
import FileUpload from "../components/commens/FileUpload";
import Button from "../components/commens/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
const FormPage2 = ({ onNext, onBack }) => {
  const FormSchema = z.object({
    company: z.string().min(2, "Company name is required"),
    jobTitle: z.string().min(2, "Job title is required"),
    experience: z.string().min(1, "Experience level is required"),
    industry: z.string().min(1, "Industry is required"),
    summary: z.string().min(10, "Professional summary is required"),
    resume: z
      .instanceof(FileList)
      .refine((files) => files?.length > 0, "Resume/CV is required")
      .refine((files) => files?.length === 1, "Please upload only one file")
      .refine((files) => files?.[0]?.size <= 5000000, "Max file size is 5MB"),
    linkedin: z.string().url("Invalid URL").or(z.literal("")).optional(),
    portfolio: z.string().url("Invalid URL").or(z.literal("")).optional(),
  });

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    resolver: zodResolver(FormSchema),
  });

  console.log("Errors>>", errors);
  const onSubmit = (data) => {
    console.log("Data>>>>>", data);
    onNext(data, 2);
  };


  return (
    <div className="form-page">
      <div className="form-header">
        <h1 className="form-title">Professional Details</h1>
        <p className="form-subtitle">Tell us about your professional background and preferences.</p>
      </div>

      <form className="form-content" onSubmit={handleSubmit(onSubmit)}>
        <Input
          register={register}
          error={errors.company?.message}
          label="Company Name"
          name="company"
          placeholder="Enter your company name"
          required
        />

        <Input
          register={register}
          error={errors.jobTitle?.message}
          label="Job Title"
          name="jobTitle"
          placeholder="e.g., Senior Developer"
          required
        />

        <Select
          register={register}
          error={errors.experience?.message}
          label="Years of Experience"
          name="experience"
          placeholder="Select your experience level"
          options={[
            { value: '0-1', label: '0-1 years' },
            { value: '1-3', label: '1-3 years' },
            { value: '3-5', label: '3-5 years' },
            { value: '5-10', label: '5-10 years' },
            { value: '10+', label: '10+ years' },
          ]}
          required
        />

        <Select
          label="Industry"
          register={register}
          error={errors.industry?.message}
          name="industry"
          placeholder="Select your industry"
          options={[
            { value: 'tech', label: 'Technology' },
            { value: 'finance', label: 'Finance' },
            { value: 'healthcare', label: 'Healthcare' },
            { value: 'education', label: 'Education' },
            { value: 'retail', label: 'Retail' },
            { value: 'other', label: 'Other' },
          ]}
          required
        />

        <Textarea
          register={register}
          error={errors.summary?.message}
          label="Professional Summary"
          name="summary"
          placeholder="Briefly describe your professional background and expertise..."
          rows={5}
          required
        />

        <FileUpload
          register={register}
          control={control}
          error={errors.resume?.message}
          label="Upload Resume/CV"
          name="resume"
          accept=".pdf,.doc,.docx"
          required
        />

        <Input
          register={register}
          error={errors.linkedin?.message}
          label="LinkedIn Profile"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/yourprofile"
        />

        <Input
          register={register}
          error={errors.portfolio?.message}
          label="Portfolio Website"
          name="portfolio"
          type="url"
          placeholder="https://yourportfolio.com"
        />

        <div className="form-actions">
          <Button variant="secondary" onClick={onBack}>
            <ChevronLeft size={20} /> Back
          </Button>
          <Button variant="primary" type="submit">
            Next Step <ChevronRight size={20} />
          </Button>
        </div>
      </form>
    </div>
  );
};
export default FormPage2;