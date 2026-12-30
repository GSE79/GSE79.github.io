## :book: Control Systems: Theory, Application, Product Development

<details>
    <summary> Introduction </summary>
  
> Audience

This project is presented with engineers, scientists, and students in mind.  Those with interest in control systems, connectivity solutions, and production infrastructure will find real-word product examples.  In an effort to "bridge the gap" between education and implementation, examples work through necessary theory then implementation in Firmware, Software, and Hardware.
> Goal

A primary goal of this work is to demonstrate an ecosystem approach to developing controllers, gateways, and other components.  Consider companies operating in satellite communication, medical device, manufacturing, or similar mechatronic industries.  They sell products which implement many forms of real-time control: low-level motor control, high-level position/speed control, temperature control, level control, and more.  Control products are industrial, embedded, or mixed systems.  Often controllers utilize gateway features to connect with data and management systems that span networks of varying technology.  Starting from an ecosystem architecture will improve time to market by simplifying implementation in FW/SW and maximizing reuse of tested core IP.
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

If it's fast in the real-world, it has to be fast in the computer too.  Changes in temperature or level of LN2 are controlled very slowly in a cryogenic freezer.  Real-world effects are measurable over minutes with full control periods lasting days or longer.  For these control cycles, if the compute system can generally execute on a 1-minute period effective control of temperature and level is possible.  However, it may be necessary to perform digital signal processing on sensor inputs used in the temp/level control.  Fast sensor inputs could be measured and processed at 100 Hz to produce a clean filtered signal at 1-minute samples.  Now a hierarchy of timing requirements is building.  If we consider the real-time control loop that is driving voltage to the carousel motor, it requires deterministic execution of 1000 Hz or faster.  Remember, the CPU must have the speed of calculation AND speed of data acquisition/transmission.  The CPU must be able to refresh the calculation inputs fast enough to calculate accurate outputs.
> Machine Computing Limitations

Always remember that a computer is a machine, a computing machine.  It can do a limited number of things utilizing its finite amount of memory, storage, and calculation cycles.  Given enough time and resources, a custom machine can be built to achieve optimal performance.  When schedule and resource constraints are real, a different type of machine must be integrated from components available for purchase.  There's always more than one way to solve a problem in product development.  Choosing the right HW for the FW/SW is critical.  Along with timing, memory, storage, i/o, and networking must be considered.  What about user interfaces?  How do our customers interact with the product?  Should the user interface be integral to the controller?  What about interfaces for our production staff and service techs?  Do distributors need their own interface?  What about testing and reporting quality metrics?

A mix of bare-metal uCs, SBCs running QNX, and connected servers can be ideal for satellite ground station systems.  Low-level axis control closes a speed loop about motor rotor RPM.  A uC with hard real-time FW execution can handle axis control.  Local antenna control, including the main trajectory planning loop, executes synchronously with, and slower than, the axis speed loops.  An SBC running QNX can handle antenna control.  Assume the antenna is not alone, some ground station applications require multiple antennae moving synchronously, possibly performing hand-offs, or at least co-located.  A server system with data backend and application server run the supervisory monitor and control systems.  
> Cross-Platform Computing

What is cross-platform computing?  It's clear from the ground station controller example that a variety of independent computing machines must integrate, communicate, and perform a coordinated task as one distributed system.  If we can develop FW/SW solutions that are reusable without modification, time to market can be reduced while improving reliability.  Cross-platform code is FW/SW developed for portability and use on various platforms.  Within a sub-ecosystem of uCs, SBCs, and Linux Systems, a clean architecture for control systems enables completely reusable code across all devices in the embedded/Linux ecosystem.  C/C++ is the ideal language for the embedded/Linux ecosystem.

Mixed industrial and embedded systems are commonly implemented.  If industrial components are to work with embedded components, they must share information, the must communicate.  Very few, if any, industrial controllers support C/C++ programming.  Instead, they tend toward IEC61131 languages or similar proprietary languages.  Structured Text and Ladder Logic are among the more common IEC61131 languages.  Good arguments can be made for organizations with high enough earnings to justify exclusive use of Siemens control products or Rockwell control products.  Because Siemens and Rockwell offer a complete ecosystem of products and portable code across their own products.  Regardless, industrial systems must communicate with embedded systems.

In this context, cross-platform coding extends to inter-communication concepts and how to coordinate operations of dissimilar systems.  Only a limited subset of technologies support execution of C/C++ outside the embedded/Linux realm.  Web assemblies can be compiled from C/C++ code.  They can be served from embedded controllers to implement efficient communication across between the embedded/Linux device and a webbrowser.  Java and other languages running with OS support can execute compiled library code built for the same machine/OS from C/C++ code.  Windows, WIN32, applications support development in C/C++.  Other technologies will require custom development on each tech stack, doubling the amount of work, preventing reuse of core IP across platforms.   


</details>

<details>
    <summary> Commercial Considerations </summary>

> Make vs Buy Decision

Commercial objectives drive product developments.  As part of the development process, engineers must consider if the product under development will meet its commercial objectives.  Will it be to market in time for advertised or contract date?  What decisions must the development team make to meet the schedule?  What happens if more time is needed?  How much will it cost to produce?  What margins are expected?  What is the return on investment?  Quality is also important.  Some systems must be verifiably accurate at installation, others can support some flaws with continuous improvement and user feedback.

If the schedule is short, integration of components available for purchase is faster than ground-up development of custom components.  Buying is better when the schedule is short.  It often leads to a higher per unit cost that is quicker to production release.  If time permits, development of custom components could be the best approach for demanding applications and high-volume products.  If quality is paramount, robust testing is necessary.  
> Faster Time to Market

Often FW/SW development is begun on proof-of-concept HW.  Evolution of the HW can occur over time.  Perhaps driven by performance enhancements, new features, or cost-down initiatives, HW changes are inevitable.  If cleanly architected, development engineers can spend more time on new innovations and less time on recreations for new HW.

</details>

<details>
    <summary> General Theory </summary>
    
> Computing for Controls

</details>

<details>
    <summary> Clean Architecture for Controls </summary>
    
> the Embedded/Linux ecosystem

</details>

<details>
    <summary> Ground Station ACS </summary>
    
> Embedded Controllers

> Industrial Devices

</details>

## [website: TOC](https://gse79.github.io/)











