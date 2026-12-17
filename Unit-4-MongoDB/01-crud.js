const mongoose = require("mongoose");

const Student = mongoose.model("Student", new mongoose.Schema({
    name: String,
    age: Number
}));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/fsd_workshop");
    console.log("MongoDB connected");

    const s = await Student.create({ name: "Anoop", age: 20 });
    console.log("Created:", s.name, s.age);

    await Student.updateOne({ _id: s._id }, { age: 21 });
    console.log("Updated:", (await Student.findById(s._id)).age);

    await Student.deleteOne({ _id: s._id });
    console.log("Deleted");
}

main()
    .catch(console.error)
    .finally(() => mongoose.disconnect());












