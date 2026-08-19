const createGreeting = (firstName, lastName, timeOfDay) => {
    const formatName = (firstName, lastName) => {
        return firstName + " " + lastName;
    };

    const getGreeting = (timeOfDay) => {
        switch (timeOfDay) {
            case "morning":
                return "Good Morning";
            case "afternoon":
                return "Good Afternoon";
            case "evening":
                return "Good Evening";
            default:
                return "Hello";
        }
    };
    return (getGreeting(timeOfDay) + ", " + formatName(firstName, lastName));
};

console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));