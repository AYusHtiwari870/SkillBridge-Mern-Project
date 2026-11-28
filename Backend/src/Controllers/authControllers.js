const register = async (req, res) => {};
const login = async (req, res) => {};
const logout = async (req, res) => {};
const getme = async (req, res) => {
    res.send("running")
};

export { register, login, logout, getme };
