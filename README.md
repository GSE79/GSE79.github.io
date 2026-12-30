## :bulb: Control Systems: Concepts, Applications, Products
> Audience

This project is presented with engineers, scientists, and students in mind.  Those who may be interest in control systems, connectivity solutions, and production IT infrastructure will find example solutions to real-word product applications.
> Goal

A primary goal of this work is to demonstrate an enterprise ecosystem approach to development of control and connectivity products.  Consider companies operating in satellite communication, medical device, manufacturing, or similar mechatronic industries.  They sell products which implement many forms of real-time control: low-level motor control, high-level position/speed control, temperature control, level control, and more.  Control products are industrial, embedded, or mixed systems.  Often controllers utilize gateway features to connect with data and management systems that span networks of varying technology.
> Real-world Applications

We could be tasked with the development of a control products line, scalable to support a range of satellite ground station antennae.  We could be tasked with the development of a robotic gripper that integrates via API with a Linux robot controller.  We could be asked to implement a motion, level, and temperature control system for a cryogenic freezer with continuously evolving API integrations for BMS.    
> First Principles Approach

Example developments are documented using a "first principles" approach to apply physics, mathematics, and computer science to real-world products.  Solutions are implemented in Firmware, Software, and Hardware.  Critical relationships between HW and the FW/SW execution are examined for sufficient time characteristics.  Systems engineering and mechatronic analysis are conducted to guarantee performance according specifications. Digital security   
> Cross-Platform, Reusable, Core IP

Consider implementation of controllers using a clean architecture for control system FW/SW on bare metal, RTOS, Linux, and Windows systems in C/C++.  Whether on a custom PCB with uC and fast low-level control, or an embedded SBC with real-time execution from an RTOS, or running reliably on a Linux or Windows computer, a core set of libraries can be developed to support all of these controller platforms.  Core IP is encapsulated in ANSI C libraries with no reliance on standard libraries.  These form a set of tools that are cross-platform and reusable.  Control loops, DSP algorithms, and complex mathematics are implemented for use on bare metal controllers, Linux kernel modules, and Windows w32 drivers without modification of the core IP.
> API Features

We then introduce API features to the C/C++ controller code.  We architect the code cleanly and make it reusable for both controller and API connected devices.  Now we can integrate with GUI and data systems.  Integrations form an ecosystem of controllers, connected systems, and devices.  
> GUIs, Simulators, and Data Systems

This project will demonstrate some common integrations with backend and frontend systems for production, data, and user interfaces.  Using web assemblies, our clean C/C++ integrates with HTML/Javascript frontends. Now embedded controllers are enabled with web frontends and live data.  Using the same C/C++ IP without modification, rich PC GUIs are developed to support production personnel, technicians, and others from C#/.NET.  Again, without modification, C/C++ IP is used to develop Qt based applications for analysis and simulation.


## [Link to the Live Site](https://gse79.github.io/)











