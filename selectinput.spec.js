import { mount } from "@vue/test-utils";
import SelectInput from "@/components/SelectInput.vue";

describe("SelectInput.vue", () => {
  const item = {
    display: { text: "Pet Type:" },
    directives: { name: "pet_type", class: "form-select" },
    options: [
      { value: "dog", text: "Dog" },
      { value: "cat", text: "Cat" },
      { value: "other", text: "Other" }
    ]
  };

  test("renders label text correctly", () => {
    const wrapper = mount(SelectInput, {
      props: { item, modelValue: "dog" }
    });

    expect(wrapper.find("label").text()).toBe("Pet Type:");
  });

  test("renders all options", () => {
    const wrapper = mount(SelectInput, {
      props: { item, modelValue: "" }
    });

    const options = wrapper.findAll("option");

    expect(options).toHaveLength(3);
    expect(options[0].text()).toBe("Dog");
    expect(options[1].text()).toBe("Cat");
    expect(options[2].text()).toBe("Other");
  });

  test("v-model updates when user selects an option (using wrapper.vm)", async () => {
    const wrapper = mount(SelectInput, {
      props: { item, modelValue: "" }
    });

    // simulate selecting "cat"
    await wrapper.find("select").setValue("cat");

    // check emitted value
    expect(wrapper.emitted()["update:modelValue"][0][0]).toBe("cat");

    // check wrapper.vm computed value
    expect(wrapper.vm.inputValue).toBe("cat");
  });
});
