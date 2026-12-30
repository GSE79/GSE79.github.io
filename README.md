## :book: Control Systems: Theory, Application, Product Development

<details>
    <summary> Introduction </summary>
  
> Audience

This project is presented with engineers, scientists, and students in mind.  Those with interest in control systems, connectivity solutions, and production infrastructure will find real-word product examples.  In an effort to "bridge the gap" between education and implementation, examples work through necessary theory then implementation in Firmware, Software, and Hardware.
> Goal

A primary goal of this work is to demonstrate an enterprise ecosystem approach to developing controllers, gateways, and other components.  Consider companies operating in satellite communication, medical device, manufacturing, or similar mechatronic industries.  They sell products which implement many forms of real-time control: low-level motor control, high-level position/speed control, temperature control, level control, and more.  Control products are industrial, embedded, or mixed systems.  Often controllers utilize gateway features to connect with data and management systems that span networks of varying technology.  Starting from an ecosystem architecture will improve time to market by simplifying implementation in FW/SW and maximizing reuse of tested core IP.
> Real-world Applications

We could be tasked with the development of a control products line, scalable to support a range of satellite ground station antennae.  We could be tasked with the development of a robotic gripper that integrates via API with a Linux robot controller.  We could be asked to implement a motion, level, and temperature control system for a cryogenic freezer with continuously evolving API integrations for BMS.    
> First Principles Approach

Example developments are documented using a "first principles" approach to apply physics, mathematics, and computer science to real-world products.  Solutions are implemented in Firmware, Software, and Hardware.  Critical relationships between HW and FW/SW execution are examined for sufficient timing.  Systems engineering and mechatronic analysis are conducted to guarantee performance according to specifications. Digital security architecture is considered.  
> Cross-Platform, Reusable, Core IP

Consider implementation of controllers using a clean architecture for control system FW/SW on bare metal, RTOS, Linux, and Windows systems in C/C++.  Whether on a custom PCB with uC and fast low-level control, or an embedded SBC with real-time execution from an RTOS, or running reliably on a Linux or Windows computer, a core set of libraries can be developed to support all of these controller platforms.  Core IP is encapsulated in ANSI C libraries with no reliance on standard libraries.  These form a set of tools that are cross-platform and reusable.  Control loops, DSP algorithms, and complex mathematics are implemented for use on bare metal controllers, Linux kernel modules, and Windows w32 drivers without modification of the core IP.
> API Features

We then introduce API features to the C/C++ controller code.  We architect the code cleanly and make it reusable for both controller and API connected devices.  Now we can integrate with GUI and data systems.  Integrations form an ecosystem of controllers, connected systems, and devices.  
> GUIs, Simulators, and Data Systems

This project will demonstrate some common integrations with backend and frontend systems for production, data, and user interfaces.  Using web assemblies, our clean C/C++ integrates with HTML/Javascript frontends. Now embedded controllers are enabled with web frontends and live data.  Using the same C/C++ IP without modification, rich PC GUIs are developed to support production personnel, technicians, and others from C#/.NET.  Again, without modification, C/C++ IP is used to develop Qt based applications for analysis and simulation.

</details>

<details>
    <summary> Practical Considerations </summary>

> Critical Timing Requirement

Physics, mathematics, and computer science theory define what can and cannot possibly be done.  The intersection of theory with real component limitations is explained in this project.  Hardware used in computing systems establishes a fundamental limit on software timing.  An oscillator will drive a main CPU clock.  If the oscillator is highly deterministic with very little frequency error, the CPU main clock will be stable.  A lower quality oscillator will cause the CPU clock to exhibit frequency error.  Implementation of real-time mathematics in computing systems requires a known relationship between real physical time and FW/SW execution time.
> Rule of Thumb 👍

If it's fast in the real-world, it has to be fast in the computer too.  Changes in temperature or level of LN2 are controlled very slowly in a cryogenic freezer.  Real-world effects are measurable over minutes with full control periods lasting days or longer.  For these control cycles, if the compute system can generally execute on a 1-minute period effective control of temperature and level is possible.  However, it may be necessary to perform digital signal processing on sensor inputs used in the temp/level control.  Fast sensor inputs could be measured and processed at 100 Hz to produce a clean filtered signal at 1-minute samples.  Now a hierarchy of timing requirements is building.  If we consider the real-time control loop that is driving voltage to the carousel motor, it requires deterministic execution of 1000 Hz or faster.

</details>

## [website: SimpleModelExplorer](https://gse79.github.io/)











