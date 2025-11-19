import { mount } from "@vue/test-utils";
import RadioInput from "@/components/RadioInput.vue";

describe("RadioInput.vue", () => {
  it("renders radio with merged props and emits update:modelValue", async () => {
    const item = {
      directives: { value: "cat", name: "pet_type" },
      display: { text: "Cat" }
    };

    const wrapper = mount(RadioInput, {
      props: {
        item,
        modelValue: ""
      }
    });

    // wrapper.vm.merged should contain merged directives + display
    expect(wrapper.vm.merged.directives.value).toBe("cat");
    expect(wrapper.vm.merged.display.text).toBe("Cat");

    const radio = wrapper.find("input[type='radio']");
    expect(radio.exists()).toBe(true);

    // simulate selecting the radio button
    await radio.trigger("change");

    // assert update:modelValue emitted
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")[0]).toEqual(["cat"]);
  });

  it("marks the radio as checked when modelValue matches", () => {
    const item = {
      directives: { value: "dog" },
      display: { text: "Dog" }
    };

    const wrapper = mount(RadioInput, {
      props: {
        item,
        modelValue: "dog"
      }
    });

    const radio = wrapper.find("input[type='radio']");
    
    expect(radio.element.checked).toBe(true);
  });
});
