"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class TaskManager {
    createTask(name) {
        console.log(`Creating task: ${name}`);
    }
}
class sendEmail {
    sendingEmail(to) {
        console.log(`Sending email to ${to}`);
    }
}
const tm = new TaskManager();
tm.createTask("Aamir");
const se = new sendEmail();
se.sendingEmail("belal@gmail.com");
