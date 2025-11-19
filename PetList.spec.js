import { shallowMount } from "@vue/test-utils";
import PetList from "@/components/PetList.vue";
import { PetListRecipe } from "@/recipes/rPetList.js";
import { PetFolioRecipe } from "@/recipes/rPetFolio.js";

describe("PetList.vue", () => {

  const item = {
    display: {
      name: "Buddy",
      age: 3,
      breed: "Golden Retriever",
      gender: "Male",
      petType: "Dog",
      vaccines: ["Rabies"]
    },
    favorite: true
  };

  it("merges item with PetListRecipe", () => {
    const wrapper = shallowMount(PetList, {
      props: { item }
    });

    expect(wrapper.vm.merged).toEqual({
      ...PetListRecipe,
      ...item
    });
  });

  it("toggles details when button is clicked", async () => {
    const wrapper = shallowMount(PetList, { props: { item } });

    expect(wrapper.vm.detailsAreVisible).toBe(false);

    await wrapper.vm.toggleDetails();
    expect(wrapper.vm.detailsAreVisible).toBe(true);

    await wrapper.vm.toggleDetails();
    expect(wrapper.vm.detailsAreVisible).toBe(false);
  });

  it("emits actions based on recipe when handleAction is triggered", () => {
    const wrapper = shallowMount(PetList, { props: { item } });

    // Take any button from PetFolioRecipe
    const btn = PetFolioRecipe.petListButtons[0];

    wrapper.vm.handleAction(btn);

    // Check emitted event
    expect(wrapper.emitted()[btn.on.action]).toBeTruthy();
    expect(wrapper.emitted()[btn.on.action][0][0]).toEqual(wrapper.vm.merged);
  });
});
