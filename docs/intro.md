---
sidebar_position: 1
---

# Tutorial Intro

Let's get your **Java project running in less than 5 minutes**.

## Getting Started

First, make sure you have an IDE installed.

### Install your IDE

From the **Fiserv Software Center**, install one of the following:

- **Visual Studio Code**
- **IntelliJ IDEA Community or Ultimate**

Either IDE works for Java development—you can pick the one you prefer.

### What you'll need

- **Java 21**  
  Download from the Fiserv Software Center or install the latest LTS JDK available.

- **Maven 3.9+**  
  Maven is used to build and run the project.

- **Git**  
  Your workstation usually comes with Git pre-installed. If not, install it from the Software Center.

## Clone the project

Start by cloning the project repository.

Use the placeholder URL below and replace it with the real repository URL provided by your team:

```bash
git clone https://your-placeholder-repo-url.com/project.git
````

After cloning:

```bash
cd project
```

## Build the project

Use **Maven** to download dependencies and compile the application:

```bash
mvn clean install
```

This command will:

* Download all project dependencies
* Compile the Java code
* Run unit tests (if available)
* Produce a build artifact

## Run the project

Start the application using Maven:

```bash
mvn spring-boot:run
```

Or, if the project is not Spring Boot–based:

```bash
mvn exec:java
```

Once running, you’ll see logs in your terminal.
If the project exposes endpoints, they will typically be available at:

```
http://localhost:8080/
```

## Edit the code

Open the project in your IDE:

* In **VS Code**, choose *File > Open Folder*
* In **IntelliJ**, choose *File > Open*

As soon as you modify any Java file, the IDE or Maven will automatically recompile incrementally.

You're ready to start coding!