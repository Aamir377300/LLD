
class TaskManager{
    createTask(name: string){
        console.log(`Creating task: ${name}`)
    }
}

class sendEmail{
    sendingEmail(to: string){
        console.log(`Sending email to ${to}`);
    }
}

const tm = new TaskManager()
tm.createTask("Aamir")

const se = new sendEmail()
se.sendingEmail("belal@gmail.com")