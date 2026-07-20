function PetCategorySelectors({
  formData,
  setFormData,
  existingPets = [],
  error,
  onChange,
}) {
  const handlePetChange = (e) => {
    const value = e.target.value;
    if (value === "ADD_NEW_PET") {
      const newPet = prompt("Enter new pet's name:");
      if (newPet && newPet.trim() !== "") {
        setFormData((prev) => ({ ...prev, pet: newPet.trim() }));
      } else {
        // Reset back to previous value or empty if prompt was canceled
        e.target.value = formData.pet || "";
      }
    } else {
      onChange(e);
    }
  };

  // Ensure newly added pet appears in the select dropdown options immediately
  const isCustomPet = formData.pet && !existingPets.includes(formData.pet);
  const displayPets = isCustomPet
    ? [...existingPets, formData.pet]
    : existingPets;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="block text-xs font-semibold text-gray-400 mb-1">
          Select Pet
        </label>

        <div>
          <select
            name="pet"
            value={formData.pet}
            onChange={handlePetChange}
            className={`w-full px-3 py-2 text-sm bg-white border ${
              error ? "border-red-400" : "border-gray-200"
            } rounded-xl focus:outline-none`}
          >
            <option value="" disabled>
              Choose
            </option>
            {displayPets.map((petName) => (
              <option key={petName} value={petName}>
                {petName}
              </option>
            ))}
            <option
              value="ADD_NEW_PET"
              className="text-green-600 font-semibold"
            >
              + Add New Pet
            </option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-400 mb-1">
          Select Category
        </label>
        <select
          name="category"
          value={formData.category}
          onChange={onChange}
          className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none"
        >
          <option value="General">General</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Health">Health</option>
        </select>
      </div>
    </div>
  );
}

export default PetCategorySelectors;
