# UML Diagram Studio — Software Modeling & Model Answer Key

An interactive **UML Diagram Studio** web application and complete **Software Modeling: Model Answer Key** built from the 48-slide *Software Modeling – UML* lecture deck (Lethbridge & Laganière, *Object-Oriented Software Engineering: Practical Software Development using UML and Java*, 2005; Prof. Zarras) and the 40-mark *Software Engineering* Model Answer Key.

🌐 **Live Website:** https://antor1112225.github.io/software-modeling-uml-guide/

---

## Part 1: Interactive Website Features (`index.html`, `styles.css`, `app.js`)

- **Hash-Routed SPA Navigation:** Instant switching across `#class`, `#usecase`, `#package`, `#sequence`, `#state`, `#activity`, and `#answers` with sub-tabs (`📘 Theory`, `📐 Diagram`, `✏️ Example`).
- **Collapsible Theory Accordions:** Clean `<details>`/`<summary>` sections with visibility tables, multiplicity rules, and step-by-step guides.
- **Interactive SVG Diagram Explorers:** Clickable UML elements (`.pick` nodes) in Class, Use Case, Package, Sequence, and Activity diagrams that highlight on selection and display role, attributes, and dependencies.
- **Interactive State Machine Simulator:** Step-by-step Traffic Light time-out and trigger simulator (`after(30s)`, `vehicleWaitingToTurn`, `after(25s)`, `after(5s)`).
- **Java Code & Quick Quizzes:** Side-by-side Aggregation vs. Composition Java examples and multiple-choice self-check quizzes with instant green/red grading, explanations, and score tracking.
- **Responsive & Print-Ready:** Automatic light/dark theme (`prefers-color-scheme`) and `@media print` support for full-sheet printing.

### Project Files
| File | Purpose |
| :--- | :--- |
| `index.html` | Hash-routed SPA structure, SVG diagrams, theory accordions, and quizzes |
| `styles.css` | Academic maroon-and-gold theme, dark mode, responsive grid, print rules |
| `app.js` | Hash router, interactive SVG `.pick` inspector, quiz engine, state simulator |
| `README.md` | Combined website documentation and complete Model Answer Key |

---

## Part 2: Software Modeling — Model Answer Key

**Course:** Software Engineering | **Topic:** Software Modeling – UML | **Full Marks:** 40 | **Time:** 1 Hour  
> *Note: The paper asks for any 4 of 5 in Section B and any 2 of 3 in Section C. This key answers every question so that any choice is covered.*

### SECTION A: Short Answers (8 × 1 = 8 marks)

#### Q1. Define a UML use case diagram. `[1 mark]`
A use case diagram is a UML behavioural diagram that shows the functional requirements of a system as a set of **use cases** (services or goals), the **actors** that interact with them, and the relationships between them, all drawn inside a **system boundary**.

#### Q2. What is a package in a UML package diagram? `[1 mark]`
A package is a general-purpose grouping mechanism (a namespace) that organises related model elements such as classes, use cases and other packages into one cohesive unit. It is drawn as a tabbed folder, and a package diagram shows packages and the dependencies between them.

#### Q3. What does multiplicity specify in a class diagram? `[1 mark]`
Multiplicity specifies how many instances of one class can be linked to a single instance of the associated class, for example `1`, `0..1`, `*` or `1..*`.

#### Q4. What is a reflexive association? `[1 mark]`
A reflexive association is an association from a class to **itself**, meaning one object of the class is related to other objects of the same class (for example, an `Employee` *manages* other `Employees`).

#### Q5. State one key difference between aggregation and composition. `[1 mark]`
In **aggregation** (hollow diamond) the part can exist independently of the whole. In **composition** (filled diamond) the part's life depends on the whole, so when the whole is destroyed its parts are destroyed too.

#### Q6. What does a lifeline represent in a sequence diagram? `[1 mark]`
A lifeline represents one participant (object) in the interaction and its existence over time. It is drawn as a dashed vertical line hanging below the participant's box.

#### Q7. What is a trigger in a state diagram? `[1 mark]`
A trigger is the event that causes a transition to fire when the object is in the source state (for example `buttonPressed` or `paymentReceived`).

#### Q8. What is the purpose of a fork in an activity diagram? `[1 mark]`
A fork splits one incoming flow into two or more **concurrent (parallel)** flows, so that activities can run at the same time. A join later synchronises them.

---

### SECTION B: Short Questions (4 × 4 = 16 marks)

#### Q9. Explain the purpose of a use case diagram and the roles of actors and use cases. `[4 marks]`
- **Purpose:** A use case diagram captures *what* a system should do from the user's point of view, without describing *how*. It defines the scope of the system, records functional requirements, and gives developers, clients and testers a common, easy-to-read picture.
- **Actor:** An actor is an external entity (a person, another system or a device) that interacts with the system and lies outside the system boundary. It is drawn as a stick figure. A *primary actor* starts a use case; a *secondary actor* supports it (for example, a bank system).
- **Use case:** A use case is one unit of functionality that gives an observable, valuable result to an actor. It is drawn as an ellipse inside the boundary and named with a verb phrase (for example, *Withdraw Cash*). Actors are linked to use cases by associations, and use cases can be related by `include`, `extend` and `generalization`.
- **Example (ATM):** Actor `Customer` uses the use cases *Withdraw Cash* and *Check Balance*; actor `Bank` supports them.

#### Q10. Explain package dependency and why a change in a supplier package may affect a dependent package. `[4 marks]`
- **Dependency:** A package dependency is shown as a dashed arrow from the **client (dependent)** package to the **supplier** package. It means the client uses, imports or references elements (classes, interfaces, operations) that belong to the supplier.
- **Why a change spreads:** The client is written against the supplier's contents, so if the supplier changes, the client can break:
  - renaming or deleting a class or operation that the client calls;
  - changing an operation's signature or return type;
  - changing the meaning (behaviour) of an element the client relies on.

The dependent package then needs rework, recompilation and retesting. **Example:** A `UI` package depends on a `Business` package; if `Business` renames `placeOrder()`, the `UI` package no longer works. To reduce this risk, keep dependencies few, avoid cyclic dependencies, and depend on stable interfaces.

#### Q11. Differentiate association, aggregation and composition with suitable examples. `[4 marks]`

| Feature | Association | Aggregation | Composition |
| :--- | :--- | :--- | :--- |
| **Meaning** | General relationship between two classes ("uses / knows"). | Whole-part relationship; the part can exist alone ("has-a", weak). | Strong whole-part relationship; the part cannot exist without the whole. |
| **Notation** | Plain line (may have an arrow) | Line with a **hollow diamond** at the whole | Line with a **filled diamond** at the whole |
| **Lifetime** | Independent objects | Independent lifetimes | Part is created and destroyed with the whole |
| **Ownership** | None | Shared; a part may belong to several wholes | Exclusive; a part belongs to one whole only |
| **Example** | `Teacher` teaches `Student` | `Department` has `Teachers` (teachers remain if the department closes) | `House` has `Rooms` (rooms vanish when the house is demolished) |

#### Q12. Explain how a sequence diagram represents object collaboration. Include lifelines, messages and activation bars. `[4 marks]`
A sequence diagram shows **how objects collaborate over time** to carry out one scenario. Participants are placed across the top, and time runs downwards, so the order of messages is read from top to bottom.

- **Lifeline:** a dashed vertical line under each object that shows the object's existence during the interaction.
- **Message:** an arrow from sender to receiver. A solid line with a filled head is a synchronous call; an open head is an asynchronous call; a dashed arrow is a return. A message to the same lifeline is a self-message. Each message normally matches an operation of the receiving class.
- **Activation bar:** a thin rectangle on a lifeline showing the period in which the object is active (executing an operation or waiting for a reply).

**Example:** `Customer` sends `insertCard()` to `ATM`; `ATM` sends `verify(pin)` to `Bank`; `Bank` returns `valid`. The ordered messages show how the three objects collaborate.

#### Q13. Explain states and transitions in a state diagram. Describe trigger, guard and action. `[4 marks]`
- **State:** A state is a condition in an object's life during which it satisfies some condition, performs an activity or waits for an event (drawn as a rounded rectangle). There is one *initial pseudo-state* (filled circle) and one or more *final states* (bull's-eye).
- **Transition:** A transition is an arrow from a source state to a target state showing the object's change of state. Its label has the form `trigger [guard] / action`:
  - **Trigger:** the event that makes the transition fire (for example `paymentReceived`).
  - **Guard:** a Boolean condition in square brackets; the transition fires only if the guard is true (for example `[amount >= total]`).
  - **Action:** the behaviour performed when the transition fires, written after a slash (for example `/ sendReceipt()`).

**Example:** `Placed -> Paid : paymentReceived [amount >= total] / sendReceipt()`.

---

### SECTION C: Long / Diagram-Based Questions (2 × 8 = 16 marks)

#### Q14. File application: identify the general and specialized use cases, show include / extend, and draw the use case diagram. `[8 marks]`
- **Step 1 — Actor:** The `User` is the only actor.
- **Step 2 — General use case:** `Open File` is the general goal of the user.
- **Step 3 — Specialized use cases (generalization):** There are two ways to reach the same goal, so they are specializations of `Open File`: **Open by Typing Name** and **Open by Browsing**. Each inherits the behaviour of `Open File` and adds its own way of choosing the file.
- **Step 4 — Include and extend:**
  - `<<include>>` is used for behaviour that is *always* needed: `Open File` includes **Validate File Name**, and `Open by Browsing` includes **Display Folder Contents**.
  - `<<extend>>` is used for behaviour that happens only under a condition: **Show File-Not-Found Message** extends `Open File` only when the file is not found.

```mermaid
flowchart LR
  User((User)) --> OpenFile([Open File])
  subgraph File Application
    OpenFile -. "<<include>>" .-> Validate([Validate File Name])
    NotFound([Show File-Not-Found Message]) -. "<<extend>> [file not found]" .-> OpenFile
    TypeName([Open by Typing Name]) -->|specialization| OpenFile
    Browse([Open by Browsing]) -->|specialization| OpenFile
    Browse -. "<<include>>" .-> Display([Display Folder Contents])
  end
```

> **Rule of thumb:** the base use case is complete without an extending use case, but it is not complete without an included one. Generalization (hollow triangle) points from the specialized use case to the general one.

#### Q15. Company, Branch, Employee and Address: draw the class diagram and justify the relationships. `[8 marks]`

```mermaid
classDiagram
  class Company {
    -name : String
    -regNo : String
    +addBranch(b)
  }
  class Branch {
    -branchId : int
    -name : String
    +getEmployees()
  }
  class Employee {
    <<abstract>>
    -empId : int
    -name : String
    -salary : double
    +getDetails()
    +calculatePay()
  }
  class Payable {
    <<interface>>
    +calculatePay()
  }
  class Address {
    -street : String
    -city : String
    -postCode : String
    -country : String
  }
  class Manager {
    -bonus : double
    +approveLeave()
  }
  class Developer {
    -language : String
    +writeCode()
  }

  Company "1" *-- "1..*" Branch : has
  Branch "1" o-- "0..*" Employee : employs
  Company "*" --> "1" Address : located at
  Branch "*" --> "1" Address : situated at
  Employee "*" --> "1" Address : lives at
  Employee ..|> Payable
  Employee <|-- Manager
  Employee <|-- Developer
```

- **Company ◆── Branch (composition, `1` to `1..*`):** a branch belongs to exactly one company and has no meaning after the company is closed, so its life depends on the company. A company has at least one branch.
- **Branch ◇── Employee (aggregation, `1` to `0..*`):** a branch employs many employees, but an employee still exists if a branch is closed (he or she can be moved to another branch), so the part has an independent life.
- **Company, Branch, Employee ──▶ Address (association):** each of them has one address (multiplicity `1` at the `Address` end). Many employees can share one address, hence `*` at the `Employee` end. `Address` is a separate class because it is reused and has its own attributes.
- **Generalization:** `Manager` and `Developer` are kinds of `Employee`. They inherit the common attributes of the abstract class `Employee` and add their own (`bonus`, `language`).
- **Interface:** `Employee` realizes the `Payable` interface (dashed line with hollow triangle) because any class that gets paid must provide `calculatePay()`; this keeps payroll code independent of the concrete class.

#### Q16. Registration: draw a sequence diagram (normal and one alternative flow) and explain how it complements a class diagram. `[8 marks]`
**Participants:** `User`, `RegistrationUI` (registration interface), `RegistrationService` and `Database` (used by the service to check and store the user).

```mermaid
sequenceDiagram
  actor User
  participant UI as :RegistrationUI
  participant Service as :RegistrationService
  participant DB as :Database

  User->>+UI: 1: enterDetails()
  UI->>+Service: 2: register(details)
  Service->>Service: 3: validate()
  Service->>+DB: 4: emailExists(email)
  DB-->>-Service: 5: result

  alt email not registered - normal flow
    Service->>+DB: 6: saveUser(details)
    DB-->>-Service: 7: saved
    Service-->>UI: 8: success
    UI-->>User: 9: show success message
  else email already exists - alternative flow
    Service-->>-UI: 6a: error('Email already used')
    UI-->>-User: 7a: show error message
  end
```

- **Normal flow:** the user enters details; the UI calls `register(details)`; the service validates them and asks the database whether the email exists. If it does not, the service saves the user and the UI shows a success message.
- **Alternative flow:** if the email already exists, the service returns an error and the UI shows an error message. The `alt` fragment with its guards shows the two choices.
- **How it complements a class diagram:**
  - The **class diagram** is static (structure); the **sequence diagram** is dynamic (time-ordered messages for one scenario).
  - Each lifeline is an instance of a class in the class diagram.
  - Each message must correspond to an **operation** in the receiving class (helping discover missing operations like `emailExists()`).
  - Messages are only possible between **associated** classes, verifying that the class diagram has the needed relationships.
