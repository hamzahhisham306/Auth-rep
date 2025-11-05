import Input from "../components/commens/Input";
import Select from "../components/commens/Select";
import RadioGroup from "../components/commens/RadioGroup";
import Checkbox from "../components/commens/CheckBox";
import Button from "../components/commens/Button";
import { ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const FormPage1 = ({ onNext }) => {

  const FormSchema = zod.object({
    firstName: zod.string().min(3, "First name is required"),
    lastName: zod.string().min(3, "Last name is required"),
    email: zod.string().email("Invalid email address"),
    phone: zod.string().min(10, "Phone number is required"),
    dateOfBirth: zod.string().min(1, "Date of birth is required"),
    country: zod.string().min(1, "Country is required"),
    gender: zod.string().min(1, "Gender is required"),
    marketingConsent: zod.boolean().optional(),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(FormSchema),
  });



  const onSubmit = (data) => {

    console.log("Data>>>>>", data);
    onNext(data, 1);
  }
  return (
    <div className="form-page">
      <div className="form-header">
        <h1 className="form-title">Personal Information</h1>
        <p className="form-subtitle">Let's start with the basics. Fill in your personal details.</p>
      </div>

      <form className="form-content" onSubmit={handleSubmit(onSubmit)}>
        <div className="form-row">
          <Input
            label="First Name"
            name="firstName"
            placeholder="Enter your first name"
            required
            register={register}
            error={errors.firstName?.message}
          />
          <Input
            label="Last Name"
            name="lastName"
            placeholder="Enter your last name"
            required
            register={register}
            error={errors.lastName?.message}
          />
        </div>

        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="your.email@example.com"
          required
          register={register}
          error={errors.email?.message}
        />

        <Input
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          required
          register={register}
          error={errors.phone?.message}
        />

        <Input
          label="Date of Birth"
          name="dateOfBirth"
          type="date"
          register={register}
          required
          error={errors.dateOfBirth?.message}
        />

        <Select
          label="Country"
          name="country"
          placeholder="Select your country"
          error={errors.country?.message}
          options={[
            { value: 'us', label: 'United States' },
            { value: 'uk', label: 'United Kingdom' },
            { value: 'ca', label: 'Canada' },
            { value: 'au', label: 'Australia' },
            { value: 'other', label: 'Other' },
          ]}
          register={register}
          required
        />

        <RadioGroup
          label="Gender"
          name="gender"
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'other', label: 'Other' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say' },
          ]}
          register={register}
          error={errors.gender?.message}
          required
        />

        <Checkbox
          label="I agree to receive marketing communications"
          name="marketingConsent"
          register={register}
          error={errors.marketingConsent?.message}
        />

        <div className="form-actions">
          <Button variant="primary" type="submit">
            Next Step <ChevronRight size={20} />
          </Button>
        </div>
      </form>
    </div>
  );
};
export default FormPage1;