import numpy as np

def cost_function(user_function, params):
    return user_function(params)

def adam_optimizer(user_function, initial_params, learning_rate, beta1=0.9, beta2=0.999, epsilon=1e-8, iterations=100):
    params = np.array(initial_params, dtype=float)
    cost_history = []

    m = np.zeros_like(params)
    v = np.zeros_like(params)
    t = 0

    for i in range(iterations):
        t += 1


        gradients = compute_gradient(user_function, params)


        m = beta1 * m + (1 - beta1) * gradients


        v = beta2 * v + (1 - beta2) * (gradients ** 2)


        m_hat = m / (1 - beta1 ** t)


        v_hat = v / (1 - beta2 ** t)


        params -= learning_rate * m_hat / (np.sqrt(v_hat) + epsilon)

        if i%1000 == 0:
            cost = cost_function(user_function, params)
            cost_history.append(cost)
            print(f"Iteration {i+1}: Cost = {cost}")


    return params, cost_history

def compute_gradient(user_function, params, epsilon=1e-5):
    gradients = np.zeros_like(params)

    for i in range(len(params)):
        params_up = np.copy(params)
        params_down = np.copy(params)
        params_up[i] += epsilon
        params_down[i] -= epsilon

        gradients[i] = (user_function(params_up) - user_function(params_down)) / (2 * epsilon)

    return gradients


cost_fn = lambda params: sum((params[i] - i)**2 for i in range(12)) + \
                         10 * np.sin(params[0]) * np.cos(params[1]) + \
                         5 * np.exp(-0.1 * sum(params)) + \
                         sum(np.sin(params[i]) * np.cos(params[(i+1) % 12]) for i in range(12))



initial_params = [11, 10, 10, 1000, 10, 10, 23, 10, 23, 10, 10, 10]


optimized_params, cost_history = adam_optimizer(cost_fn, initial_params, learning_rate=0.01, iterations=200000)

print("Optimized Parameters:", optimized_params)
