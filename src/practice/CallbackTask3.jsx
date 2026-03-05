import { useState, useCallback } from "react";

function CallbackTask3() {

  const [form, setForm] = useState({ name:"", email:"" });

  const handleChange = useCallback((e) => {

    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

  }, []);

  return (
    <div>

      <input name="name" onChange={handleChange} />
      <input name="email" onChange={handleChange} />

    </div>
  );
}

export default CallbackTask3;