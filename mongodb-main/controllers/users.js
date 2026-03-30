import Users from "../models/users.js";


async function getUsers(req, res, next) {
  try {
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;

    const skip = (page - 1) * limit;

    const users = await Users.find({})
      .skip(skip)
      .limit(limit);

    const totalUsers = await Users.countDocuments();

    res.json({
      page,
      limit,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      data: users,
    });

  } catch (error) {
    next(error);
  }
}
// get user by id
async function getUserById(req, res, next) {
  try {
    const user = await Users.findOne({ _id: req.params.id });
    res.send(user);
  } catch (error) {
    next(error);
  }
}

// create user
async function createUser(req, res, next) {
  try {
    console.log(req.body);
    const newUser = await Users.create(req.body);
    res.send(newUser);
  } catch (error) {
    next(error);
  }
}

// update user by id

async function updateUserById(req, res, next) {
  try {
    const updatedUser = await Users.findOneAndUpdate(
      { _id: req.params.id },
      req.body,
      { new: true },
    );
    res.send(updatedUser);
  } catch (error) {
    next(error);
  }
}

// delete user by id

async function deleteUserById(req, res, next) {
  try {
    const deletedUser = await Users.findOneAndDelete({ _id: req.params.id });
    if (!deletedUser) {
      res.status(404).json({ message: "User not found" });
    }

    res.send(deletedUser);
  } catch (error) {
    next(error);
  }
}

export { getUserById, getUsers, createUser, updateUserById, deleteUserById };
