// PassengerForm.tsx
import { useState } from "react";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";

export interface PassengerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passport: string;
}

interface PassengerFormProps {
  onSubmit: (data: PassengerData) => void;
  initialData?: PassengerData;
  submitLabel?: string;
  onCancel?: () => void;
}

export default function PassengerForm({
  onSubmit,
  initialData,
  submitLabel = "Add passenger",
  onCancel,
}: PassengerFormProps) {
  const [form, setForm] = useState<PassengerData>(
    initialData || {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      passport: "",
    }
  );
  const [submitted, setSubmitted] = useState(false);

  // Simple validation
  const isValid =
    form.firstName.trim().length > 1 &&
    form.lastName.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(form.email) &&
    /^[\d+ \-()]{7,}$/.test(form.phone) &&
    form.passport.trim().length > 3;

  const handleChange = (key: keyof PassengerData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (isValid) onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-200"
      autoComplete="off"
    >
      <div className="flex flex-col gap-2 md:flex-row">
        <div className="flex-1">
          <label className="block text-sm mb-1 font-medium">First Name</label>
          <Input
            placeholder="First Name"
            value={form.firstName}
            onChange={e => handleChange("firstName", e.target.value)}
            required
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm mb-1 font-medium">Last Name</label>
          <Input
            placeholder="Last Name"
            value={form.lastName}
            onChange={e => handleChange("lastName", e.target.value)}
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm mb-1 font-medium">E-mail</label>
        <Input
          placeholder="E-mail"
          type="email"
          value={form.email}
          onChange={e => handleChange("email", e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-1 font-medium">Phone</label>
        <Input
          placeholder="Phone"
          value={form.phone}
          onChange={e => handleChange("phone", e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-1 font-medium">Passport</label>
        <Input
          placeholder="Passport"
          value={form.passport}
          onChange={e => handleChange("passport", e.target.value)}
          required
        />
      </div>
      {submitted && !isValid && (
        <div className="text-red-500 text-xs">
          Please fill out all fields correctly!
        </div>
      )}
      <div className="flex gap-2">
        <Button
          type="submit"
          disabled={!isValid}
          className="w-full bg-primary"
        >
          {submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={onCancel}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
