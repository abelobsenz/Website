// Faithful ports of Abe's original 8 articles. Block kinds: 'p' (paragraph, inline $...$),
// 'h' / 'h3' (section heading), 'math' (display eqn), 'fig' (src + caption), 'code' (lang + body),
// 'list' (ul), 'quote'.

const ARTICLE_CONTENT = {
  1: {
    heroSrc: "assets/articles/article-1.jpg",
    codeDownload: null,
    blocks: [
      { k: "h", t: "De Moivre's Theorem:" },
      { k: "p", t: "De Moivre's theorem, typically taught towards the end of Pre-Calculus courses, asserts that for any complex number $z = a + bi$ (where $a,b \\in \\mathbb{R}$ and $i = \\sqrt{-1}$)," },
      { k: "math", t: "z^n = r^n\\bigl(\\cos(n\\theta) + i\\sin(n\\theta)\\bigr)\\quad\\text{for } n \\in \\mathbb{N},\\ r = \\sqrt{a^2 + b^2},\\ \\theta = \\tan^{-1}\\!\\tfrac{b}{a}\\ \\text{in degree measure.}" },
      { k: "p", t: "We can also extend the theorem to provide the $n^{\\text{th}}$ root of $z$ (or $z^{1/n}$) in the following manner," },
      { k: "math", t: "z^{1/n} = r^{1/n}\\Bigl(\\cos\\!\\left(\\tfrac{360k}{n} + \\tfrac{\\theta}{n}\\right) + i\\sin\\!\\left(\\tfrac{360k}{n} + \\tfrac{\\theta}{n}\\right)\\Bigr)\\quad\\text{for } n \\in \\mathbb{N},\\ k = 0,1,\\ldots,n-1." },
      { k: "p", t: "Since $k$ iterates from 0 to $n-1$, $z$ has $n$ roots." },

      { k: "h", t: "Applications:" },
      { k: "p", t: "De Moivre's theorem was discovered in 1707 by French mathematician Abraham de Moivre, an early pioneer of the use of complex numbers in mathematics (Maths History, 2004). Complex numbers had not been considered significant until mathematicians such as de Moivre depicted their relation to existing algebraic and geometric fields of math. On its own, de Moivre's theorem stands as a small — yet absolutely fundamental — support beam of the mathematical world of complex numbers, which has blossomed into titans of theory that shape the world as we know it. For instance, Fourier analysis, which relies on De Moivre's theorem to solve the complex-valued integral that appears in the Fourier transform, has been instrumental in signal processing and editing (Osgood, 2007). Anything that can be expressed as a waveform — sound, light, ocean waves, etc. — can be deconstructed, understood, and even edited using Fourier analysis." },
      { k: "p", t: "Given the axiomatic nature of de Moivre's theorem in the mathematical realm of complex numbers, I sought to use it to generate a theorem of my own (as to my knowledge, no one else has conjured such a theorem) regarding another region of mathematics that involves complex numbers: factoring. Specifically, I sought to factor the sum and difference of $n^{\\text{th}}$ powers in an alternate form." },

      { k: "h", t: "Background:" },
      { k: "p", t: "The factored forms of the sum or difference of $n^{\\text{th}}$ odd powers, respectively, are typically given by the following formulae:" },
      { k: "math", t: "a^n + b^n = (a + b)\\bigl(a^{n-1} - a^{n-2}b + a^{n-3}b^2 + \\cdots + a^2 b^{n-3} - a b^{n-2} + b^{n-1}\\bigr)" },
      { k: "math", t: "a^n - b^n = (a - b)\\bigl(a^{n-1} + a^{n-2}b + a^{n-3}b^2 + \\cdots + a^2 b^{n-3} + a b^{n-2} + b^{n-1}\\bigr)" },
      { k: "p", t: "But, using De Moivre's theorem, it's possible to derive an alternate form for these expressions." },

      { k: "h", t: "Proof:" },
      { k: "p", t: "We begin with the polynomial $y = x^n - a^n$, for odd $n \\in \\mathbb{N}$, and $a \\in \\mathbb{R}$. In order to factor such a polynomial, we will first find its zeros:" },
      { k: "math", t: "0 = x^n - a^n \\ \\longrightarrow\\ x^n = a^n \\ \\longrightarrow\\ x = (a^n)^{1/n}." },
      { k: "p", t: "Using exponent rules to simplify $(a^n)^{1/n}$ would eliminate any complex solutions to the equation. Therefore, we will instead use De Moivre's theorem to allow values of $x$ (including complex ones!) such that $y = 0 = x^n - a^n$." },
      { k: "p", t: "Since $a \\in \\mathbb{R}$, we have," },
      { k: "math", t: "x = (a^n)^{1/n} = |a^n|^{1/n}\\!\\Bigl(\\cos\\!\\tfrac{360k^\\circ}{n} + i\\sin\\!\\tfrac{360k^\\circ}{n}\\Bigr) = a\\Bigl(\\cos\\!\\tfrac{360k^\\circ}{n} + i\\sin\\!\\tfrac{360k^\\circ}{n}\\Bigr),\\ k = 0,1,\\ldots,n-1." },
      { k: "p", t: "Now, to obtain the factors of $y$, we have," },
      { k: "math", t: "y = \\prod_{k=0}^{n-1} \\Bigl(x - a\\bigl(\\cos\\!\\tfrac{360k^\\circ}{n} + i\\sin\\!\\tfrac{360k^\\circ}{n}\\bigr)\\Bigr)" },
      { k: "p", t: "But this can be simplified further. The argument in each factor, $\\tfrac{360k^\\circ}{n}$, will yield angles $0^\\circ,\\ \\tfrac{360(1)^\\circ}{n},\\ \\tfrac{360(2)^\\circ}{n},\\ \\ldots,\\ \\tfrac{360(n-2)^\\circ}{n},\\ \\tfrac{360(n-1)^\\circ}{n}$. Note that, since $n$ is odd, one can form $\\tfrac{n-1}{2}$ distinct pairs of angles that sum to $360^\\circ$ utilizing values of $k$ that sum to $n$." },
      { k: "p", t: "For instance, for $k=1$, $k=n-1$, $\\tfrac{360(1)^\\circ}{n} + \\tfrac{360(n-1)^\\circ}{n} = 360^\\circ$. Since pairs of angles sum to $360^\\circ$, for a given pair $(k_1, k_2)$, where $k_1 + k_2 = n$," },
      { k: "math", t: "\\tfrac{360k_1^\\circ}{n} + \\tfrac{360k_2^\\circ}{n} = 360^\\circ \\ \\longrightarrow\\ \\tfrac{360k_2^\\circ}{n} = 360^\\circ - \\tfrac{360k_1^\\circ}{n}." },
      { k: "p", t: "Therefore, $-\\tfrac{360k_1^\\circ}{n}$ and $\\tfrac{360k_2^\\circ}{n}$ are coterminal angles." },
      { k: "p", t: "By extent, for the same pair $(k_1, k_2)$, the factor $x - a(\\cos\\tfrac{360k_1^\\circ}{n} + i\\sin\\tfrac{360k_1^\\circ}{n})$ must accompany another factor," },
      { k: "math", t: "x - a\\bigl(\\cos\\tfrac{360k_2^\\circ}{n} + i\\sin\\tfrac{360k_2^\\circ}{n}\\bigr) = x - a\\bigl(\\cos(-\\tfrac{360k_1^\\circ}{n}) + i\\sin(-\\tfrac{360k_1^\\circ}{n})\\bigr) = x - a\\bigl(\\cos\\tfrac{360k_1^\\circ}{n} - i\\sin\\tfrac{360k_1^\\circ}{n}\\bigr)." },
      { k: "p", t: "Now, we can group the factored expressions for $(k_1, k_2)$ together using a difference of squares:" },
      { k: "math", t: "\\bigl(x - a(\\cos\\tfrac{360k_1^\\circ}{n} + i\\sin\\tfrac{360k_1^\\circ}{n})\\bigr)\\bigl(x - a(\\cos\\tfrac{360k_1^\\circ}{n} - i\\sin\\tfrac{360k_1^\\circ}{n})\\bigr) = (x - a\\cos\\tfrac{360k_1^\\circ}{n})^2 - (a\\sin\\tfrac{360k_1^\\circ}{n})^2." },
      { k: "p", t: "Expanding, and using the identity $\\cos^2(u) + \\sin^2(u) = 1$, we have," },
      { k: "math", t: "x^2 - 2ax\\cos\\tfrac{360k_1^\\circ}{n} + a^2." },
      { k: "p", t: "For every given pair $(k_1, k_2)$ in the factored form of $y$, of which we know there are $\\tfrac{n-1}{2}$, we can express the product of the $k_1$ and $k_2$ terms as $x^2 - 2ax\\cos\\tfrac{360k_1^\\circ}{n} + a^2$. This leads to the final factored form of $y$:" },
      { k: "math", t: "\\boxed{\\ y = x^n - a^n = (x - a)\\prod_{k=1}^{(n-1)/2}\\Bigl(x^2 - 2ax\\cos\\tfrac{360k^\\circ}{n} + a^2\\Bigr)\\ }" },
      { k: "p", t: "This is the alternate factored difference of $n^{\\text{th}}$ odd powers we set out to find. Similarly, to find the sum of $n^{\\text{th}}$ odd powers, we substitute $-a$ for $a$, leading to:" },
      { k: "math", t: "y = x^n + a^n = (x + a)\\prod_{k=1}^{(n-1)/2}\\Bigl(x^2 + 2ax\\cos\\tfrac{360k^\\circ}{n} + a^2\\Bigr)." },

      { k: "h", t: "Future Exploration:" },
      { k: "p", t: "The most fascinating aspect of this assertion is the potential for evaluating many trigonometric series based on this polynomial equality. For instance, it might be possible to prove:" },
      { k: "math", t: "\\sum_{n=1}^{k}\\cos\\!\\left(\\tfrac{360n^\\circ}{2k+1}\\right) = -\\tfrac{1}{2}\\quad \\text{for any } k \\in \\mathbb{N}." },
      { k: "p", t: "This proof and further exploration of the theorem's implications could unveil new insights into the relationships between trigonometry, polynomials, and complex numbers." },

      { k: "h", t: "Conclusion:" },
      { k: "p", t: "De Moivre's theorem, crafted over 300 years ago, has indeed enabled significant mathematical advancements and discoveries. Its application spans numerous fields, underscoring the deep interconnectivity of mathematical concepts." },
    ],
    refs: [
      ["Sum or difference of odd powers: factoring higher degree polynomials. TheProblemSite.com.", "https://www.theproblemsite.com/reference/mathematics/algebra/factoring-higher-degree-polynomials/sum-or-difference-of-odd-powers"],
      ["Abraham de Moivre — Biography. Maths History.", "https://mathshistory.st-andrews.ac.uk/Biographies/De_Moivre/"],
      ["Osgood, B. (2007). Lecture Notes for EE 261 — The Fourier Transform and its Applications.", "https://see.stanford.edu/materials/lsoftaee261/book-fall-07.pdf"],
    ],
  },

  2: {
    heroSrc: "assets/articles/article-2.jpg",
    codeDownload: null,
    blocks: [
      { k: "p", t: "MAJOR credit to NachiketUN on github for serving as the inspiration for the program itself. I couldn't have programmed it without his detailed, streamlined implementation of a similar Quadratic Sieve Algorithm." },

      { k: "h", t: "What are RSA and the Quadratic Sieve Algorithm?" },
      { k: "p", t: "RSA has been one of the most prominent asymmetric-key (meaning one key is public and one is private) encryption algorithms since its inception in 1977 by MIT colleagues Ron Rivest, Adi Shamir, and Leonard Adleman. As we'll see, RSA is predicated on the difficulty of factoring very large semi-prime numbers. Semi-prime numbers are defined as numbers with only 4 factors: 1, itself, and two primes $p$ and $q$. Looking at the semi-prime $N = 12193263122374638001$ (that's 20 digits!), it's tough to 'see' that its two prime factors are $p = 1234567891$ and $q = 9876543211$. A computer could exhaustively check divisibility of $N$ by every integer from 2 to $\\sqrt{12193263122374638001} = 3.49$ billion to find $p$ and $q$, but there ought to be a better way..." },
      { k: "p", t: "... And there is. It's called the Quadratic Sieve (QS) Algorithm, and it's currently the second most efficient way to factor large semi-primes (behind the General Number Field Sieve, which is far more complex). Of course, once quantum computers advance far enough, Shor's Algorithm will blow it out of the water, but for now, QS remains a useful algorithm for factoring, hence my decision to code it in Python to break the RSA encryption scheme." },
      { k: "p", t: "NOTE: RSA uses semi-primes upwards of 300 decimal digits, my QS Algorithm can only factor semi-primes of no more than 25 decimal digits in reasonable time. If I had a supercomputer, I could've managed the upper limit of QS of about 100 decimal digits, but no one is breaking $real$ RSA encryption as it's used on the internet." },
      { k: "p", t: "Sit back, relax, and enjoy some math and computer science!" },

      { k: "h", t: "RSA Code" },
      { k: "code", lang: "python", t: `p = 1234567891
q = 9876543211
N = p*q

def Totient(p, q):
    return (p-1)*(q-1)

def mod_inverse(a, mod):
    return pow(a, -1, mod)

def KeyGeneration(p, q):
    phi = Totient(p, q)
    e = 65537  # select a public key 1 < e < phi s.t. gcd(e, phi) = 1
    d = mod_inverse(e, phi)  # private key = modular inverse of e
    return e, d

def encrypt(m, e, N):
    return pow(m, e, N)

def decrypt(c, d, N):
    return pow(c, d, N)

def main():
    print("Welcome to the RSA Encryption Program!")
    print()
    message = int(input("Enter a number: "))
    public_key, private_key = KeyGeneration(p, q)
    c = encrypt(message, public_key, N)
    print(f"Encrypted Message: {c}")
    print(f"Decrypted Message: {decrypt(c, private_key, N)}")

main()` },

      { k: "h", t: "Explanation" },
      { k: "p", t: "Again, the core of RSA is the difficulty of factoring a large semi-prime $N$, in this case, $N = 12193263122374638001$. Since we know the prime factors of $N$, $p = 1234567891$ and $q = 9876543211$, we can compute $\\phi(p, q)$ from Euler's Totient function. $\\phi(p, q)$ represents all of the integers less than $N$ that are coprime with $N$. Then we select a public key $e$ for $1 < e < \\phi$ such that $e$ is coprime with $\\phi(p, q)$. 65537 is a popular choice for $e$ because it's prime. Encrypting an input message $m$ in integer form entails raising $m$ to the power of $e$ and then taking the remainder of the resulting value modulo $N$. We'll call this encrypted number $c$. If we know $p$ and $q$, we can find the private key (used for decryption) by finding the modular inverse of $e$ mod $N$ such that $ed \\equiv 1 \\pmod{\\phi(p,q)}$, given in the code by $\\texttt{pow(a, -1, mod)}$." },

      { k: "h", t: "Quadratic Sieve" },
      { k: "h3", t: "Abstract" },
      { k: "p", t: "To factor a semi-prime $N$, you can find $a$ and $b$, $a \\ne \\pm b$, such that" },
      { k: "math", t: "a^2 - b^2 = (a-b)(a+b) \\equiv 0 \\pmod{N}." },
      { k: "p", t: "This implies that $(a-b)(a+b) = kN$ for $k \\in \\mathbb{N}$, meaning that $\\gcd(a \\pm b, N)$ will yield a factor of $N$. The chances that this factor is nontrivial are around $\\tfrac{1}{2}$." },
      { k: "p", t: "So, we have $a^2 - b^2 \\equiv 0 \\pmod{N} \\rightarrow a^2 \\equiv b^2 \\pmod{N}$." },
      { k: "p", t: "We can define a function $Q(x) = (x + \\lfloor\\sqrt{N}\\rfloor)^2 - N$ and compute $Q(x_1), Q(x_2), \\ldots, Q(x_k)$ for integers $x_k$ over some sieving interval $[1, I]$. Ideally, we find a $Q(x_i)$ such that" },
      { k: "math", t: "Q(x_i) = (x_i + \\lfloor\\sqrt{N}\\rfloor)^2 - N = (p_1^{e_1}p_2^{e_2}\\cdots p_n^{e_n})^2 \\ \\rightarrow\\ (x_i + \\lfloor\\sqrt{N}\\rfloor)^2 \\equiv (p_1^{e_1}\\cdots p_n^{e_n})^2 \\pmod{N} \\ \\rightarrow\\ a^2 \\equiv b^2 \\pmod{N}." },
      { k: "p", t: "However, $x_i$ that satisfy this condition are rare, so instead we typically rely on a sieving process that identifies so-called smooth $Q(x_j)$ that factor completely over some pre-defined prime factor base, and then a composition process that finds a perfect square of prime factors modulo $N$ for some combination of $(x_j + \\lfloor\\sqrt{N}\\rfloor)^2$ values (each associated with a smooth $Q(x_j)$). In symbolic notation (for integers $e_n$)," },
      { k: "math", t: "Q(x_1)Q(x_2)\\cdots Q(x_j) = (p_1^{e_1}\\cdots p_n^{e_n})^2 \\ \\rightarrow\\ \\prod (x_j + \\lfloor\\sqrt{N}\\rfloor)^2 \\equiv (p_1^{e_1}\\cdots p_n^{e_n})^2 \\pmod{N} \\ \\rightarrow\\ a^2 \\equiv b^2 \\pmod{N}." },

      { k: "h3", t: "Generating Factor Base and Sieving Interval" },
      { k: "p", t: "Generating a factor base over which to factor values of $Q(x)$ is essential for QS because it forms the basis for deciding which values of $Q(x)$ to eliminate from consideration for possible combination to produce a congruence of squares modulo $N$." },
      { k: "p", t: "In order to limit the complexity of the calculations to follow, we'll only consider prime factors up to a smoothness bound $B$ in our factor base. $B$ is arbitrary, but must be large enough to generate a sufficient amount of smooth $Q(x)$ that are completely factorable over the factor base. Otherwise, we may not find a combination of $Q(x)$ that yields a congruence of squares modulo $N$." },
      { k: "p", t: "First, we need an efficient way to generate primes up to $B$, so we'll use the Sieve of Eratosthenes, which generates the first $n$ primes by excluding all multiples of integers from 2 up to $\\tfrac{n}{2}$. Here's the Python implementation:" },
      { k: "code", lang: "python", t: `def sieve_of_eratosthenes(n):
    if n < 2:
        return []
    nums, isPrime = [], []
    for i in range(0, n+1):
        nums.append(i); isPrime.append(True)
    isPrime[0] = False; isPrime[1] = False
    for j in range(2, int(n/2)):
        if isPrime[j]:
            for i in range(2*j, n+1, j):
                isPrime[i] = False
    primes = [nums[i] for i in range(n+1) if isPrime[i]]
    return primes` },
      { k: "p", t: "We can also ignore many primes lower than the smoothness bound, though. This is because for a prime to divide $Q(x)$," },
      { k: "math", t: "(x + \\lfloor\\sqrt{N}\\rfloor)^2 - N \\equiv 0 \\pmod{p} \\ \\rightarrow\\ (x + \\lfloor\\sqrt{N}\\rfloor)^2 \\equiv N \\pmod{p} \\ \\rightarrow\\ s^2 \\equiv N \\pmod{p}" },
      { k: "p", t: "for some integer $s$. If there is one solution to this congruence, there are two, since if $s_1^2 \\equiv N \\pmod{p}$ then there must be an $s_2 = p - s_1$ such that $s_2^2 = (p - s_1)^2 = p^2 - 2ps_1 + s_1^2 \\equiv s_1^2 \\equiv N \\pmod{p}$." },
      { k: "p", t: "Therefore, only primes $p$ for which $N$ is a quadratic residue $\\pmod{p}$ should be included in the factor base. We can determine whether or not $N$ is quadratic residue $\\pmod{p}$ by evaluating the Legendre symbol $\\left(\\tfrac{N}{p}\\right) = N^{(p-1)/2} \\pmod{p}$. The following Python function checks this:" },
      { k: "code", lang: "python", t: `def quad_residue(N, p):
    l = 1
    q = (p-1)//2
    x = q**l
    if x == 0:
        return 1
    N = N % p
    z = 1
    while x != 0:
        if x % 2 == 0:
            N = (N**2) % p
            x //= 2
        else:
            x -= 1
            z = (z*N) % p
    return z` },
      { k: "p", t: "And the final function of this section generates the factor base:" },
      { k: "code", lang: "python", t: `def factor_base_gen(B):
    factor_base = []
    primes = sieve_of_eratosthenes(B)
    for p in primes:
        if quad_residue(N, p) == 1:
            factor_base.append(p)
    return factor_base` },

      { k: "h3", t: "Quadratic Sieving Process" },
      { k: "p", t: "The sieving process itself involves finding values of $Q(x_s)$ that are completely factorable over the factor base, meaning that they have no other prime factors besides those that occupy the factor base. The function below, $\\texttt{smooth\\_relations}$, attempts to find these so-called smooth values of $Q(x)$:" },
      { k: "code", lang: "python", t: `def smooth_relations(factor_base, N, I):
    Q_values = []
    rootN = int(sqrt(N))
    for x in range(rootN, rootN + I):
        Q_values.append(pow(x, 2) - N)

    Q_values_OG = Q_values.copy()
    if factor_base[0] == 2:
        i = 0
        while Q_values[i] % 2 != 0:
            i += 1
        for j in range(i, len(Q_values), 2):
            while Q_values[j] % 2 == 0:
                Q_values[j] //= 2

    for p in factor_base[1:]:
        residues = STonelli(N, p)
        for r in residues:
            for i in range((r - rootN) % p, len(Q_values), p):
                while Q_values[i] % p == 0:
                    Q_values[i] //= p

    xlist, smooth_nums, indices = [], [], []
    T = 1
    for i in range(len(Q_values)):
        if len(smooth_nums) >= len(factor_base) + T:
            break
        if Q_values[i] == 1:
            smooth_nums.append(Q_values_OG[i])
            xlist.append(i + rootN)
            indices.append(i)
    return smooth_nums, xlist, indices` },
      { k: "p", t: "Let's analyze this function piece by piece." },
      { k: "p", t: "The first block creates an empty list to store values of $Q(x)$ and evaluates $Q(x) = (x + \\lfloor\\sqrt{N}\\rfloor)^2 - N$ for all $x$ in the sieving interval $[0, I]$." },
      { k: "p", t: "The next block is the first step in determining which values of $Q(x)$ are smooth. The code divides every even value of $Q(x)$ in our list by 2 until the result is odd, given that 2 is in our factor base. This process effectively removes every factor of 2 from all the elements of our list that contain them. We take a copy to ensure that our manipulations of the list containing values of $Q(x)$ don't make us lose these values." },
      { k: "p", t: "The next segment continues the process of determining which $Q(x)$ are smooth by dividing out odd primes $p$ from values of $Q(x)$ that contain them. The $\\texttt{STonelli}$ function, which is listed below, leverages the fact that all odd primes $p$ in our factor base satisfy the condition that $N$ is a quadratic residue modulo $p$ to find periodic $Q(x)$ that contain a certain prime $p$. In symbolic notation, since $s^2 \\equiv N \\pmod{p}$ has exactly two solutions for $s$, $s_1$ and $s_2 = p - s_1$, then there must also be $x_{s_1} = s_1 - \\lfloor\\sqrt{N}\\rfloor$, $x_{s_2} = s_2 - \\lfloor\\sqrt{N}\\rfloor$ such that $Q(x_{s_1} + kp) \\equiv 0 \\pmod{p}$ and $Q(x_{s_2} + kp) \\equiv 0 \\pmod{p}$ for $k \\in \\mathbb{Z}$. Once $z$ = $\\texttt{(r-rootN) \\% p}$ is one of $x_{s_1}$ or $x_{s_2}$ in the code, is found for each prime $p$, we can iterate through values of $Q(x)$, going $p$ places each iteration, and divide by $p$ until a given value of $Q(x)$ is no longer divisible by $p$." },
      { k: "p", t: "The $\\texttt{STonelli}$ function is given below:" },
      { k: "code", lang: "python", t: `def STonelli(n, p):
    assert quad_residue(n, p) == 1, "not a square (mod p)"
    q = p - 1
    s = 0
    while q % 2 == 0:
        q //= 2; s += 1
    if s == 1:
        r = pow(n, (p+1)//4, p)
        return r, p-r
    for z in range(2, p):
        if p - 1 == quad_residue(z, p):
            break
    c = pow(z, q, p)
    r = pow(n, (q+1)//2, p)
    t = pow(n, q, p)
    m = s; t2 = 0
    while (t - 1) % p != 0:
        t2 = (t*t) % p
        for i in range(1, m):
            if (t2 - 1) % p == 0:
                break
            t2 = (t2*t2) % p
        b = pow(c, 1 << (m - i - 1), p)
        r = (r*b) % p
        c = (b*b) % p
        t = (t*c) % p
        m = i
    return (r, p - r)` },
      { k: "p", t: "The final segment iterates through the values of $Q(x)$ from the copied list and determines which ones have been completely factored over the factor base, which would imply that all divisors have been divided out, resulting in a value of 1. Note too that the number of smooth $Q(x)$ collected doesn't need to exceed the size of factor base itself past some tolerance interval $T$, since finding a combination of $Q(x_i)$ becomes possible as soon as the number of smooth $Q(x)$ is the same as the number of factors in the factor base." },
      { k: "p", t: "Now that we have all smooth values of $Q(x)$, we either need to find a $Q(x_i)$ that is itself a perfect square — which is unfortunately quite unlikely — or find a combination of $Q(x)$ whose product is a perfect square modulo $N$. The latter is doable with linear algebra." },

      { k: "h3", t: "Matrix Construction" },
      { k: "p", t: "We will construct a matrix with rows corresponding to each smooth $Q(x)$, and columns corresponding to each factor in the prime factor base. The values occupying each position in the matrix will reflect the exponent on a given prime factor of a given smooth $Q(x)$ modulo 2. This has the effect of depicting whether or not the exponent on a prime factor of a given $Q(x)$ is even or odd. We want to find a combination of rows that yield 0's across the entire column space, which would imply that all exponents of all prime factors of this composite value are even, yielding a perfect square modulo $N$. The following function $\\texttt{exponent\\_matrix}$ creates said matrix with the help of a $\\texttt{factor}$ function that records each prime factor and its number of occurrences in a list for each smooth $Q(x)$." },
      { k: "code", lang: "python", t: `def factor(s, factor_base):
    factors = []
    for p in factor_base:
        while s % p == 0:
            factors.append(p); s //= p
    return factors

def exponent_matrix(smooth_nums, factor_base):
    A = []
    for s in smooth_nums:
        exp_vector = [0]*(len(factor_base))
        s_factors = factor(s, factor_base)
        for i in range(len(factor_base)):
            if factor_base[i] in s_factors:
                exp_vector[i] = s_factors.count(factor_base[i]) % 2
        if 1 not in exp_vector:
            return True, s
        A.append(exp_vector)
    return [False], transpose(A)` },
      { k: "p", t: "NOTES: (1) returns $\\texttt{True}$ if a column with all 0's is found (in which case we have a solution), (2) Transposition of matrix $A$ is done to aid calculations in the next step, Gaussian Elimination." },

      { k: "h3", t: "Gaussian Elimination" },
      { k: "p", t: "We have our exponent matrix modulo 2, now we need to solve for a combination of rows corresponding to smooth values of $Q(x)$ that, when multiplied, yield a solution. Gaussian Elimination over GF(2) (i.e. working modulo 2) does this by first identifying pivot elements in the matrix that can be used to eliminate variables and reduce the system to a simpler form. This step is crucial as it helps us isolate the rows (i.e., smooth numbers) that can be combined to potentially form a perfect square." },
      { k: "code", lang: "python", t: `def gaussian_elimination(A):
    marks = [False]*len(A[0])
    for i in range(len(A)):
        row = A[i]
        for num in row:
            if num == 1:
                j = row.index(num)
                marks[j] = True
                for k in chain(range(0, i), range(i+1, len(A))):
                    if A[k][j] == 1:
                        for i in range(len(A[k])):
                            A[k][i] = (A[k][i] + row[i]) % 2
                break
    A = transpose(A)
    sol_rows = []
    for i in range(len(marks)):
        if marks[i] == False:
            free_row = [A[i], i]
            sol_rows.append(free_row)
    if not sol_rows:
        return "No solution found. Need more smooth numbers."
    print("Found {} potential solutions".format(len(sol_rows)))
    return sol_rows, marks, A` },
      { k: "p", t: "Explanation:" },
      { k: "list", items: [
        "A boolean array $\\texttt{marks}$ of length equal to the number of columns in matrix $A$ is initialized to $\\texttt{False}$. This array tracks which columns have been used to eliminate other 1s in the same column, effectively marking the pivot columns.",
        "For each row $i$ in $A$, we search for the first occurrence of 1, which serves as our pivot element. Upon finding a pivot at column $j$, $\\texttt{marks[j]}$ is set to $\\texttt{True}$, signifying that column $j$ has been used for elimination.",
        "Using the pivot element found, the algorithm then proceeds to eliminate other 1s in the same column across different rows. For any row $k$ with a 1 in the pivot column, we add (modulo 2) the pivot row to row $k$, which effectively zeroes out the 1 in row $k$'s pivot column.",
        "After processing all rows, matrix $A$ is transposed. This step is vital as it facilitates the identification of free variables (columns that were not marked), which after transposition, become solution rows indicating combinations of smooth numbers.",
        "If there are no solution rows, more smooth numbers are needed to populate matrix rows.",
      ]},
      { k: "p", t: "Following the Gaussian Elimination and the transposition of $A$, we now look for columns (which are originally rows before transposition) that were not marked by any pivot. These unmarked columns, now rows in the transposed matrix, represent the free variables in our system. Each free variable offers a potential solution vector, which is a combination of smooth numbers that, when multiplied together, might yield a perfect square modulo $N$." },

      { k: "h3", t: "Solving for Rows with the solve_row Function" },
      { k: "p", t: "After Gaussian Elimination and identifying potential solution vectors, the $\\texttt{solve\\_row}$ function isolates specific combinations of smooth numbers that may lead to a successful factorization of $N$. This function takes the solution rows identified earlier and pinpoints which rows in the original matrix correspond to a viable solution vector." },
      { k: "code", lang: "python", t: `def solve_row(sol_rows, A, marks, K=0):
    solution_vec, indices = [], []
    free_row = sol_rows[K][0]
    for i in range(len(free_row)):
        if free_row[i] == 1:
            indices.append(i)
    for r in range(len(A)):
        for i in indices:
            if A[r][i] == 1 and marks[r]:
                solution_vec.append(r); break
    solution_vec.append(sol_rows[K][1])
    return solution_vec` },
      { k: "p", t: "The $\\texttt{solve\\_row}$ function operates as follows:" },
      { k: "list", items: [
        "It first selects a \"solution row\" based on an index $K$. This row corresponds to a free variable in the transposed matrix, indicating a potential combination of original rows (smooth numbers) that sum to zero modulo 2.",
        "The function then extracts indices within the selected solution row where the value is 1. These indices represent the original matrix's rows that, when combined, could yield a perfect square.",
        "With the indices identified, $\\texttt{solve\\_row}$ scans the entire matrix to find rows that share these indices. It constructs a solution vector comprising rows that contain a 1 in any of the marked positions. This vector signifies a group of smooth numbers that, collectively, are likely to produce a square when multiplied together.",
        "The index of the free variable itself is also appended to the solution vector, ensuring that the corresponding smooth number is included in the final product.",
      ]},
      { k: "p", t: "With our solution vector, we perform one final step to find the factors of $N$." },

      { k: "h3", t: "Computing Factors From Solution Vector" },
      { k: "p", t: "This is the final step in the sieving process! And don't worry, it's not too hard. The task is left to the $\\texttt{solve}$ function, which aims to find $a = (p_1^{e_1}\\cdots p_n^{e_n})$ and $b = \\prod (x_j + \\lfloor\\sqrt{N}\\rfloor)$ in the congruence $a^2 \\equiv b^2 \\pmod{N}$. This implies that $(a-b)(a+b) = kN$, meaning that $\\gcd(a \\pm b, N)$ will yield a factor of $N$." },
      { k: "code", lang: "python", t: `def solve(solution_vec, smooth_nums, xlist, N):
    solution_nums = [smooth_nums[i] for i in solution_vec]
    x_nums = [xlist[i] for i in solution_vec]

    square = 1
    for n in solution_nums:
        square *= n
    a = int(sqrt(square))

    b = 1
    for n in x_nums:
        b *= n

    factor = gcd(b - a, N)
    return factor` },
      { k: "p", t: "With our solution vector, we know exactly which smooth values of $Q(x)$ should be multiplied to yield a perfect square modulo $N$. We extract these values and their corresponding $x + \\lfloor\\sqrt{N}\\rfloor$ values, take the square root of the product to get $a$, multiply the $x$-values to get $b$, and compute $\\gcd(b - a, N)$ (yields same factor as $\\gcd(a-b, N)$), yielding a (hopefully non-trivial) factor of $N$." },

      { k: "h", t: "Breaking RSA" },
      { k: "p", t: "Now that we have an algorithm to factor large semi-primes, let's test it on $N = 12193263122374638001$. Here are the terminal logs:" },
      { k: "code", lang: "bash", t: `abelobsenz@Abes-MacBook-Air desktop % python3 QuadraticSieveAlgorithm.py
Enter a semiprime number:  12193263122374638001
Enter an appropriate smoothness bound:  100000
Enter an appropriate interval for smoothness testing (should be F + 1 smooth numbers):  100000
Factoring 12193263122374638001 now
Generating B-smooth factor base...
Looking for smooth numbers...
Building exponent matrix...
Unlucky, you need Gaussian elimination...
Found 1407 potential solutions
Solving congruence of squares...
Didn't work. Trying different solution vector...
Didn't work. Trying different solution vector...
Found factors!
Factors of N: (9876543211, 1234567891)` },
      { k: "p", t: "What to do with these factors, what to do? I think we should find the private key in RSA by computing the inverse of the public key (65537) mod $\\phi(9876543211, 1234567891)$!" },
      { k: "p", t: "It's 6751626181311963136. He he, time to cause some trouble." },
    ],
    refs: [
      ["Nachiket, U. (2023). Quadratic Sieve Algorithm. GitHub.", "https://github.com/NachiketUN/Quadratic-Sieve-Algorithm"],
      ["Rivest, R. L., Shamir, A., & Adleman, L. (1978). A Method for Obtaining Digital Signatures and Public-Key Cryptosystems. Communications of the ACM, 21(2), 120–126.", "https://people.csail.mit.edu/rivest/Rsapaper.pdf"],
      ["Pomerance, C. (1984). The Quadratic Sieve Factoring Algorithm. In Advances in Cryptology: EUROCRYPT 84.", "https://link.springer.com/chapter/10.1007/3-540-39568-7_16"],
      ["NIST. (2020). Post-Quantum Cryptography.", "https://csrc.nist.gov/Projects/post-quantum-cryptography"],
    ],
  },

  3: {
    heroSrc: "assets/articles/article-3.jpg",
    codeDownload: null,
    blocks: [
      { k: "p", t: "Hello! It's been a couple of months since my last journal entry, but I've been working on one of my most ambitious projects yet: a DIY magnetic field generator!" },
      { k: "p", t: "This summer, I will be interning at the USC Mann School of Pharmacy in the Seidler Lab, studying pharmaceutical approaches to disaggregate Tau fibril filaments in the context of Alzheimer's Disease (AD). While planning an innovative approach to this complex challenge, I stumbled upon the potential of magnetic fields." },
      { k: "p", t: "At first glance, it might seem like a bad idea — placing a magnet near your arm. Do you feel your arm being attracted to the magnet? Not unless you're wearing a neodymium cuff! Biological systems are not very susceptible to magnetic fields. This can be beneficial: for example, Magnetic Resonance Imaging (MRI) uses field flux densities (which can be thought of as field strength, since the magnetic force scales with flux density) of 0.5–3 Tesla, yet patients aren't ripped apart." },
      { k: "p", t: "However, recent studies indicate that magnetic fields can have subtle effects on biological systems, especially over long periods. One paper by Weiler M, Stieger KC, Long JM, Rapp PR (2020) conducted a meta-analysis of studies examining the impact of low-frequency alternating magnetic fields on memory and cognitive function in AD patients and found improvements in many of the studies." },
      { k: "p", t: "Another study by Darwish, S. M., & Darwish, I. M. (2022) investigated the impact of Static Magnetic Fields (SMF) on tau at the conformational level, finding that even weak magnetic fields (0–2.2 mT) could shift absorption band peaks in Fourier Transform Infrared Spectroscopy in the amide IV and V regions, corresponding to side-chain and tertiary structures. This suggests changes in the magnetic moments within tau residues, implying changes in bond angles or lengths, presenting the possibility of leveraging SMFs to create fibril instability." },
      { k: "p", t: "Perhaps the most promising and least investigated mechanism for disaggregating tau fibrils via magnetic fields is magnetomechanical therapy. Magnetomechanical effects arise from magnetic nanoparticles (typically iron-oxides) in a biological region of interest that are exposed to a low-frequency alternating magnetic field. The study by Nikitin AA, Ivanova AV, Semkina AS, Lazareva PA, Abakumov MA (2022) discusses the mechanisms for these magnetomechanical effects, as well as their application in, most notably to my project, deforming DNA strands (I will most certainly be returning to this study in the next article to examine further)." },
      { k: "p", t: "I wanted to investigate the implications of both SMF and AMF, so I set out to find a way to generate each. The issue is, an electromagnet setup with both SMF and AMF capabilities is expensive. To stay within my budget, I built my own setup." },

      { k: "h", t: "Coils" },
      { k: "p", t: "For my coil selection, I chose the Heyiarbeit 12V 1200N pulling force solenoid electromagnet from Amazon, priced at around \\$35. The main advantage of buying such an electromagnet instead of wrapping copper magnet wire around a bobbin is the presence of a core. The magnetic field flux density of a solenoid coil in a vacuum (or approximately in air) can be calculated as:" },
      { k: "math", t: "B = \\tfrac{\\mu_0 NI}{L}" },
      { k: "p", t: "Where $B$ is the magnetic flux density in Tesla, $I$ is the current in amperes, $\\mu_0$ is the vacuum permeability, $N$ is the number of turns, and $L$ is the length of the solenoid in meters. However, if the solenoid is surrounded by a magnetically susceptible core such as iron, the equation becomes:" },
      { k: "math", t: "B = \\tfrac{\\mu_0 \\mu_r NI}{L}" },
      { k: "p", t: "Where $\\mu_r > 1$ is the relative permeability of the core material. This coefficient encapsulates the enhanced magnetic permeability of magnetically susceptible materials over air, which can increase flux density by orders of magnitude." },
      { k: "p", t: "A core must fit the coil design to optimize flux density enhancements. For that reason, it is much more viable to purchase the coil online than to buy magnetic wire, bobbins, core material, etc., and then manipulate them to get a functioning coil." },

      { k: "h", t: "Coil Setup" },
      { k: "p", t: "To enhance the uniformity and strength of the generated magnetic field, one can arrange two electromagnet coils in a pseudo-Helmholtz configuration, with current flowing in opposite directions through each coil to create opposing polarity between them. I chose to position the electromagnets very close (1–1.5 cm apart) to maximize central field flux density." },
      { k: "p", t: "Experimentally-determined Coil Parameters as determined by multimeter and LCR meter:" },
      { k: "list", items: [
        "Combined inductance: $L = 205$ mH",
        "Total Resistance: $R = 23.9$ Ohms",
      ]},

      { k: "h", t: "SMF Components" },
      { k: "p", t: "An SMF setup (Figures 1 and 2) is generally simple to accomplish once you have some coils to work with. It requires only a variable power supply, some wiring, and maybe a fuse for safety." },
      { k: "p", t: "Currently, I'm facing some power dissipation issues in the DC circuit. Namely, while each coil seems to perform without significant heating effects at 12V for long periods of time, exposure to 21V and 0.85A (which is less than the theoretical maximum of 12 + 12 = 24V) in the pseudo-Helmholtz configuration appears to create significant heating effects in a short period of time and increasing resistance in the coils (thus decreasing current). According to my power supply, the power dissipation in the circuit when these effects are observed is approximately 17.5W. Nonetheless, for a short period of time, I'm able to produce an approximately 160mT central field flux density in the SMF setup." },

      { k: "h", t: "AMF Components" },
      { k: "p", t: "An AMF setup (Figures 3 and 4) is not as easily achieved as the SMF setup. Initially, I wanted to control the frequency at which the current alternates in Hz, but that would necessitate a function generator and an amplifier, both of which can be pricey and perhaps unviable for a high school student with little to no previous experience in electronics. Given that most studies investigating the magnetomechanical effects of nanoparticles (NPs) in AMFs operate within a frequency range of less than 100Hz, I decided to select a single frequency within this range to test. Any electrician would likely agree that the simplest frequency to implement in this range would be 60Hz, as the AC frequency in home outlets is 60Hz. Therefore, all I needed was a transformer to allow me to vary output voltage in my AC circuit design, with a set frequency output of 60Hz, which was far cheaper and easier to implement." },
      { k: "p", t: "There were a few more challenges with the AMF setup as well. For instance, I was unsure that I could generate any significant AMF strength at all due to the increased impedance of inductors (i.e., magnets) when fed AC. In a DC circuit, total impedance ($Z$) is equal to the equivalent resistance ($R$) of the circuit. Thus, per Ohm's law, current in amps in the circuit is expressed as:" },
      { k: "math", t: "I = \\tfrac{V}{Z} = \\tfrac{V}{R}" },
      { k: "p", t: "Where $V$ is voltage in volts. However, in the case of an AC circuit with an inductor, the inductor will resist changes in current to oppose changes in magnetic flux (per Lenz's law), so there will be an extra element to total impedance of the circuit. This extra element is quantized as the imaginary component of impedance, otherwise known as reactance. Reactance in ohms is expressed as:" },
      { k: "math", t: "X_L = 2\\pi f L" },
      { k: "p", t: "Where $L$ is the inductance of the inductor in henries and $f$ is the frequency in Hz. Then total impedance is given as:" },
      { k: "math", t: "|Z| = \\sqrt{X_L^2 + R^2}" },
      { k: "p", t: "So the current through an inductor in an AC circuit is reduced, potentially significantly depending on inductance and applied frequency. Since the previously-shared equation for magnetic field flux density depicts current as scaling linearly with current, such a drop in current would compromise magnetic flux density. To make sure I could generate a sufficiently powerful AMF, I needed to know the combined inductance of the electromagnet coils, so I bought an LCR meter off Amazon. According to my measurements, the total inductance of my Helmholtz electromagnet setup is 205 millihenries, making total impedance 80.89 ohms. To generate the peak magnetic field flux density as I did in the DC design, I'd need to drive 68.76V across the circuit, while my electromagnet coils are only rated for a combined 24V!" },
      { k: "p", t: "The silver lining is that I've found that the voltage rating is more of a power rating in disguise. Since these electromagnets were designed for DC usage, the combined 24V rating for both coils is meant to keep power dissipation below a certain threshold, 17.5W, as previously calculated." },
      { k: "p", t: "In an AC circuit, the current in the circuit is constantly changing, so power dissipation is smaller for a given peak current or voltage in the AC waveform. The 'Root Mean Square' (RMS) of peak AC can be used to find the equivalent DC for the purpose of examining power dissipation in the AC circuit. In the case of a pure sinusoidal waveform for AC, which I've confirmed is the type outputted by my transformer with an oscilloscope, that corresponds to dividing peak current in the AC circuit by a factor of $\\sqrt{2}$. Additionally, increased total impedance (due to an increase in inductive reactance) tends to lower current through the AC circuit. Although, increased impedance in the circuit, $Z$, replaces $R$ in the DC circuit power equation, thus offsetting some of the power dissipation reduction. With an impedance of 80.89 ohms, to stay within the bounds of the power maximum:" },
      { k: "math", t: "\\sqrt{P/Z} = 0.465\\ \\text{A RMS}" },
      { k: "p", t: "corresponding to 0.71 A peak current. Therefore, I can safely drive a voltage of:" },
      { k: "math", t: "V = 0.658 \\times 80.89 = 53.21\\ \\text{V}" },
      { k: "p", t: "across both coils without exceeding the theoretical power dissipation maximum." },
      { k: "p", t: "The ratio between maximum peak magnetic field flux density in the AMF setup, and maximum flux density in the SMF setup should be equal to the ratio between maximum current in the AC and DC circuits, since flux density scales linearly with current. Therefore, the theoretical maximum peak flux density achievable in my AMF setup is:" },
      { k: "math", t: "B_{AMF} = B_{SMF} \\cdot \\tfrac{I_{DC}}{I_{AC\\text{peak}}} = 160\\text{ mT} \\cdot \\tfrac{0.658}{0.85} = 123.81\\text{ mT}" },

      { k: "h", t: "Conclusion — For Now" },
      { k: "p", t: "There's still so much I want to explore in this area of study; this article was just intended to showcase my design for the necessary circuitry to make it achievable. The next article will focus more on the possible mechanisms of magnetomechanical effects and SMF exposure, and in a few months, when I have access to lab materials such as tau protein samples, hopefully I'll have tangible results for you all!" },

      { k: "h", t: "Figures" },
      { k: "fig", src: "assets/articles/figure1.png", caption: "Figure 1: Simplified SMF circuit diagram with Helmholtz-like configuration for electromagnet coils." },
      { k: "fig", src: "assets/articles/figure2.png", caption: "Figure 2: SMF setup with central field flux density of 160.38mT." },
      { k: "fig", src: "assets/articles/figure3.png", caption: "Figure 3: Simplified AMF circuit diagram with Helmholtz-like configuration. Note the ground terminal — more important in an AC context because it helps keep the AC waveform undistorted by establishing an absolute 0 voltage point." },
      { k: "fig", src: "assets/articles/figure4.png", caption: "Figure 4: AMF setup with peak central field flux density of 89.71mT." },
    ],
    refs: [
      ["Weiler M, Stieger KC, Long JM, Rapp PR. Transcranial Magnetic Stimulation in Alzheimer's Disease: Are We Ready? eNeuro. 2020.", "https://doi.org/10.1523/ENEURO.0235-19.2019"],
      ["Darwish, S. M., & Darwish, I. M. (2022). Spectroscopic investigation of tau protein conformational changes by static magnetic field exposure. J. Phys. Commun., 6(7), 075004.", "https://doi.org/10.1088/2399-6528/ac7d3a"],
      ["Nikitin AA, Ivanova AV, Semkina AS, Lazareva PA, Abakumov MA. Magneto-Mechanical Approach in Biomedicine. Int J Mol Sci. 2022.", "https://doi.org/10.3390/ijms231911134"],
    ],
  },

  4: {
    heroSrc: "assets/articles/article-4.jpg",
    codeDownload: null,
    blocks: [
      { k: "p", t: "As promised, here is a journal article further justifying the nature of my summer project, which aims to expose tau protein in Alzheimer's Disease (AD) to various static and alternating magnetic fields with the hope of changing its conformational state." },
      { k: "p", t: "AD is a progressive neurodegenerative disorder characterized by cognitive decline, memory loss, and behavioral changes. It is the most common cause of dementia, affecting millions of people worldwide. The exact cause of AD is not fully understood, but it is known to involve the accumulation of abnormal protein aggregates in the brain, particularly amyloid-beta plaques and tau tangles." },
      { k: "p", t: "Tau protein is a microtubule-associated protein primarily found in neurons. Under normal conditions, tau stabilizes microtubules, which are essential for maintaining the structure and function of neurons. However, in AD, tau undergoes abnormal hyperphosphorylation, leading to its detachment from microtubules. This process causes tau to aggregate into insoluble fibrils, forming neurofibrillary tangles (NFTs) within neurons. The accumulation of tau tangles is believed to disrupt neuronal function and contribute to neurodegeneration through mechanisms such as microtubule disassembly, synaptic dysfunction, neuroinflammation, and cell death." },
      { k: "p", t: "I have compiled a list of a few critical studies, each focusing on a different aspect of my project. Importantly, none of these studies are my project; I'm not trying to reproduce results, but rather to acquire my own results. Instead, these studies serve as well-established 'guideposts,' all pointing to the need for further investigations in the emerging field of magnetobiology (not an academic term)." },

      { k: "h", t: "Guidepost One: Transcranial Magnetic Stimulation in an Alternating Magnetic Field" },
      { k: "p", t: "Transcranial Magnetic Stimulation (TMS) is an in vivo therapy for many neurodegenerative diseases, including Alzheimer's (Zhu et al.). The basic notion behind TMS is Lenz's law: a change in magnetic flux will be opposed by a conductor, such as an electromagnet. Even if there is no initial current in the electromagnet, a current will be induced to generate a magnetic field that opposes the change in flux." },
      { k: "p", t: "Consider the brain, how does it work? Neurons transmit electrical signals to other neurons through synaptic pathways. In this way, the brain can be thought of as a highly complex electromagnet. When the brain is exposed to an external alternating magnetic field (AMF), and magnetic flux is oscillating, Lenz's law tells us there will be induced currents in these synaptic pathways. These currents can be especially helpful for stimulating degenerative areas of the brain, like those present in AD patients. Stimulation of these regions can rescue synaptic plasticity such as that created by long-term potentiation. Previous studies have found high frequency (5Hz or above, which is actually considered very low in the magneto-mechanical field as a whole!) TMS to improve synaptic plasticity in the dorsolateral prefrontal cortex, the precuneus cortex, and the cerebellum (Zhu et al.). Since the brain is interconnected, strengthening neurons in these regions contributes to net cognition." },
      { k: "p", t: "Additionally, while controversial, some researchers believe that magnetoreceptors respond to external magnetic fields by changing their conformations, thus regulating entire signaling pathways that may be conducive to disaggregation of tau or amyloid-beta structures (Zhu et al.). One such suspected magnetoreceptor is Cryptochrome (CRY), a nuclear protein commonly expressed in eukaryotes which is believed to undergo deformation at a particular binding domain. Additionally, ISCA1, another magnetoreceptor, has been found to contribute to neuronal activation in cultured hippocampal neurons exposed to an external magnetic field. The proposed mechanism for this effect is the crucial role ISCA1 could play in protecting mitochondrial function in AD-afflicted neurons." },
      { k: "p", t: "The result of the application of AMFs in vivo seems promising from a physiological standpoint, but are there tangible impacts in the in vivo studies conducted thus far? Yes there are!" },
      { k: "p", t: "In all of 12 studies examining TMS in vivo, patient scores on the Mini-Mental State Examination (MMSE) were found to increase, suggesting improved cognitive function, while patient scores on the Alzheimer's Disease Assessment Scale-Cognitive (ADAS-Cog) were found to decrease, also suggesting improved cognitive function (Zhu et al.)." },
      { k: "p", t: "These studies are incredibly inspirational when it comes to the overall usefulness of magnetic fields in mitigating AD progression, although, I won't be doing anything in vivo, I'm just focusing on tau! So let's dive into a guidepost a little more attuned with my project." },

      { k: "h", t: "Guidepost Two: Molecular Excitations in a Static Magnetic Field" },
      { k: "p", t: "A static magnetic field (SMF) is, as its name denotes, time-constant. Unlike TMS, SMF effects are not attributed to Lenz's law but to other mechanisms." },
      { k: "p", t: "Think of a compass. It points in the direction of a magnetic field because a tiny magnet within the compass aligns with the external field. Electrons moving within their orbitals in atomic configurations constitute moving charges, thus creating a magnetic field. Therefore, every compound acts as a sort of compass, willing to align with a sufficiently strong external magnetic field. This 'compass,' essentially measuring the tendency of the compound to align with an external field, is referred to as the magnetic moment. The magnitude of the magnetic moment of a compound is weakened by opposite spin ordering within electron pairs in constituent atoms and lack of alignment within the molecular lattice. Consequently, most biological compounds act as very weak magnets. Nonetheless, a sufficiently powerful SMF can subtly affect the energetic interactions of molecular bonds within compounds like tau, potentially altering its aggregation state." },
      { k: "p", t: "For instance, one study found that a 0–2.2 mT SMF applied over a span of two minutes could alter the vibrational modes within tau residues, corresponding to changes in the tau's dynamic conformational state (Darwish et al.). Analysis by Fourier Transform Infrared (FTIR) Spectroscopy demonstrated higher overall band intensity (but lower/constant in some spectral regions!) across the entire frequency range tested in the study for the exposed tau sample than for the control sample." },
      { k: "p", t: "In this case, band intensity between the ground state and the (k+1)th eigenvalue can be expressed as" },
      { k: "math", t: "I = \\tfrac{8\\pi^{3} N}{3 h c (4\\pi\\epsilon_0)}(E_k - E_0)\\sum_{\\alpha = x,y,z}(R_{\\alpha,k})^2" },
      { k: "p", t: "where most symbols represent constants with the exception of $E_k$, the energy that a molecule achieves upon being excited by the infrared light, and $R_{\\alpha,k}$, the variation of the dipole moment between the ground state and the (k+1)th eigenvalue. The increase in overall band intensity observed in FTIR Spectroscopy of the exposed sample suggests an increase in the magnitude of the variation of the dipole moment of the exposed tau sample upon being exposed to IR light (since $E_k$ is presumed constant post-SMF exposure and during FTIR Spectroscopy). The change in the dipole moment variation implies a shift in the conformational state within tau residues, whether that be the distance separating charges, spatial arrangement of bonds (i.e. dipole moments may be being aligned in a particular direction), or other conformational changes." },
      { k: "p", t: "Additionally, the study found a shift in the location of band peaks in the exposed sample toward generally higher wavenumbers via FTIR Spectroscopy. These shifts primarily occurred in the fingerprint region (700 cm⁻¹ to 1200 cm⁻¹) of the absorption spectrum. The vibrational mode of a molecule is the way(s) in which its bonds vibrate with respect to time; some vibrational modes include stretching and bending. Since the frequency of a vibrational mode of a molecule excited by light is given as" },
      { k: "math", t: "\\nu = \\tfrac{1}{2\\pi}\\sqrt{\\tfrac{k}{\\mu}}" },
      { k: "p", t: "where $\\mu$ is the reduced mass of constituent atoms and $k$ is the force constant of the bond, the shift in band peaks in the exposed sample correspond to a greater force constant $k$. This implies changes in the vibrational modes, such as bond stiffness, angles, and length. One can certainly deduce that the transition to higher wavenumbers indicates higher energy bonds." },
      { k: "p", t: "Although the weak magnetic dipoles of biological structures like tau will not allow them to be disaggregated strictly by an SMF of realistic strength, this study demonstrates that it's still possible to achieve conformational changes within tau substructures with a relatively weak SMF, suggesting their potential as a therapeutic complement, and serving as a crucial guidepost for my project (Darwish et al.)." },
      { k: "p", t: "It would be nice to be able to directly disaggregate tau fibrils with a magnetic field though, wouldn't it? Luckily, there's yet another effect to explore!" },

      { k: "h", t: "Guidepost Three: Magneto-Mechanical Deformation in an Alternating Magnetic Field" },
      { k: "p", t: "Magneto-mechanical deformation involves using magnetic fields to physically deform biological structures such as tau. Biological structures generally do not respond to external magnetic fields of realistic strength. However, introducing magnetic nanoparticles (MNPs) can facilitate this process. MNPs are fragments of paramagnetic materials that lie along an easy axis of magnetization; however, upon exposure to an external magnetic field, MNPs align with said field." },
      { k: "p", t: "Superparamagnetic iron oxides like magnetite (Fe₃O₄) are commonly used in biomedical research due to their non-toxicity and strong magnetic moments (Nikitin et al.). I will be using Ferumoxytol, which is essentially magnetite wrapped in a polyglucose sorbitol carboxymethyl ether coating. Ferumoxytol's ability to bind to tau fibrils is particularly significant, as is its high magnetization." },
      { k: "p", t: "AMFs can stimulate oscillatory motion of these MNPs, aligning with their therapeutic goal: to exert time-variant stretching, shearing, or compressive forces that ultimately lead to structure deformation. As an AMF changes direction sinusoidally, so do the magnetic moments within MNPs, albeit with a phase lag (Nikitin et al.). One can think of MNPs in an AMF as numerous children pushing and pulling on a man's coat until it's ripped off. The ability of Ferumoxytol to bind to tau fibrils enhances the potential effectiveness of this approach." },
      { k: "p", t: "Once the magnetic field direction suddenly changes in the AMF configuration, two types of relaxation (i.e. realignment with the new magnetic field direction, in this case) occur: Brownian relaxation and Néel relaxation (Nikitin et al.). In Néel relaxation, the MNP doesn't physically move, but rather its magnetic moment simply flips along the easy axis of magnetization, which is not really conducive to mechanical effects on the structure it is bound to, and tends to waste energy on heat dissipation instead. Conversely, Brown relaxation, which can occur when an MNP is suspended in a fluid, corresponds with physical movement of the MNP in addition to the alternating magnetic moment vector, which is clearly much more conducive to mechanical effects." },
      { k: "p", t: "One such mechanical effect is magnetic torque. MNP-aligned magnetic torque at maximal AMF amplitude in J may be expressed as" },
      { k: "math", t: "L = \\mu B" },
      { k: "p", t: "where $B$ is the strength of the magnetic field in T, and $\\mu$ is the magnitude of the magnetic moment in J/T. I calculated that, under ideal conditions, magnetic torque on a single MNP should be 25–200 pN·nm for my AMF generator configuration, which is obviously extraordinarily small, yet sufficient nonetheless, as the threshold for dsDNA denaturation is a mere 10 pN·nm!" },
      { k: "p", t: "In fact, I'm particularly excited about this approach because magneto-mechanical therapy is very up and coming as of now, for applications such as denaturing DNA." },
      { k: "p", t: "One study examined a magnetite-chymotrypsin (CT) conjugate exposed to a 16–410 Hz AMF of amplitude 88 mT, finding a decrease in CT enzyme activity of 63% (Efremova et al.)." },
      { k: "p", t: "Another study found that the magneto-mechanical approach could separate complementary ssDNA strands with a binding energy of 90 kcal/mol (Veselov et al.)!" },
      { k: "p", t: "So, I'd say magneto-mechanical deformation of tau protein is far from a wild dream!" },

      { k: "h", t: "Guidepost Four: Magneto-Mechanical-Assisted Drug Delivery in an Alternating Magnetic Field" },
      { k: "p", t: "Though slightly less relevant to my project, magneto-mechanical-assisted drug delivery is promising. This technique uses MNPs conjugated to therapeutic compounds to enhance their delivery to the brain." },
      { k: "p", t: "The Blood-Brain Barrier (BBB) often prevents drugs from effectively targeting hyperphosphorylated AD tau. However, drugs attached to MNP carriers, accelerated by an SMF towards the brain region, can more easily cross the BBB. This approach, though not the focus of my project, offers an intriguing avenue for enhancing therapeutic delivery to AD-affected regions." },

      { k: "h", t: "Conclusion" },
      { k: "p", t: "Armed with these guideposts, which serve as inspirations for the use of both SMFs and AMFs in mitigating tauopathy, I hope to generate successful and novel research this summer at my USC internship!" },
      { k: "p", t: "Thank you so much for reading!" },
    ],
    refs: [
      ["Nikitin, A. A., et al. (2022). Magneto-Mechanical Approach in Biomedicine. Int J Mol Sci, 23(19), 11134.", "https://doi.org/10.3390/ijms231911134"],
      ["Darwish, S. M., & Darwish, I. M. (2022). Spectroscopic investigation of tau protein conformational changes by static magnetic field exposure. J. Phys. Commun., 6(7), 075004.", "https://doi.org/10.1088/2399-6528/ac7d3a"],
      ["Zhu, Y., et al. (2024). Neuroprotective effects of repetitive transcranial magnetic stimulation on Alzheimer's disease. Neuroprotection, 2, 16–32.", "https://doi.org/10.1002/nep3.40"],
      ["Efremova, M. V., et al. (2018). In situ Observation of Chymotrypsin Catalytic Activity Change Actuated by Non-Heating Low-Frequency Magnetic Field. ACS Nano, 12(4), 3190–3199.", "https://doi.org/10.1021/acsnano.7b06439"],
      ["Veselov, M. M., et al. (2022). Modulation of α-Chymotrypsin Conjugated to Magnetic Nanoparticles by the Non-Heating Low-Frequency Magnetic Field. ACS Omega, 7, 20644–20655.", "https://doi.org/10.1021/acsomega.2c00704"],
    ],
  },

  5: {
    heroSrc: "assets/articles/article-5.jpg",
    codeDownload: null,
    blocks: [
      { k: "p", t: "Back in February, I factored the sum and difference of $n^{\\text{th}}$ odd powers using De Moivre's Theorem in what is, to my knowledge, a novel approach. Additionally, I referenced a single application of my theorem related to evaluating a certain trigonometric series." },
      { k: "p", t: "In this article, I'd like to extend my theorem to the sum and difference of even powers and explore some more complex applications that would be very difficult to figure out without my theorem." },
      { k: "p", t: "Let's Dive In!" },

      { k: "h", t: "Sum and Difference of Even Powers" },
      { k: "p", t: "Unlike in the February proof for the sum/difference of odd powers, in which I was able to find the factorization for the difference $x^n - a^n$ and then substitute $-a$ for $a$ (because $n$ is presumed odd) to get the sum $x^n + a^n$, I will have to split the sum/difference of even powers into two cases." },

      { k: "h3", t: "Case 1: Difference" },
      { k: "p", t: "This is the easier case." },
      { k: "p", t: "Just as in the February proof, using De Moivre's Theorem, we can prove that:" },
      { k: "math", t: "x^n - a^n = \\prod_{k=0}^{n-1}\\Bigl(x - a(\\cos\\tfrac{360k^\\circ}{n} + i\\sin\\tfrac{360k^\\circ}{n})\\Bigr)\\ \\text{for any } n \\in \\mathbb{N}." },
      { k: "p", t: "In fact, the only difference between the odd $n$ cases and the even $n$ difference case lies in how we group the $x - a(\\cos\\tfrac{360k^\\circ}{n} + i\\sin\\tfrac{360k^\\circ}{n})$ terms such that the imaginary component disappears." },
      { k: "p", t: "We're looking for pairs $(k_1, k_2)$ selected from the set $k \\in \\{0, 1, 2, \\ldots, n-1\\}$ such that $\\tfrac{360k_1^\\circ}{n} + \\tfrac{360k_2^\\circ}{n} = 360^\\circ$, as such would imply that $-\\tfrac{360k_1^\\circ}{n}$ and $\\tfrac{360k_2^\\circ}{n}$ are coterminal angles." },
      { k: "p", t: "In order for this to be true, $k_1 + k_2 = n$, meaning we can form pairs $(1, n-1), (2, n-2), (3, n-3), \\ldots, (\\tfrac{n}{2} - 1, \\tfrac{n}{2} + 1)$ such that the only leftover $k$ values are $k = 0$ and $k = \\tfrac{n}{2}$ since $n$ is presumed even. Thus, there must be $\\tfrac{n}{2} - 1$ $(k_1, k_2)$ pairs." },
      { k: "p", t: "Now we can continue with the rest of the proof from February, finding that the expression $x^2 - 2ax\\cos\\tfrac{360k_1^\\circ}{n} + a^2$ encapsulates both the $x - a(\\cos\\tfrac{360k_1^\\circ}{n} + i\\sin\\tfrac{360k_1^\\circ}{n})$ and $x - a(\\cos\\tfrac{360k_2^\\circ}{n} + i\\sin\\tfrac{360k_2^\\circ}{n})$ factors for a given pair $(k_1, k_2)$." },
      { k: "p", t: "Finally, we recognize that the excluded $k$ values, $k = 0$ and $k = \\tfrac{n}{2}$, correspond to the factors $(x - a)$ and $(x + a)$, respectively." },
      { k: "p", t: "So the final factored form for the difference of even powers is given as:" },
      { k: "math", t: "\\boxed{\\ x^n - a^n = (x - a)(x + a)\\prod_{k=1}^{n/2 - 1}\\Bigl(x^2 - 2ax\\cos\\tfrac{360k^\\circ}{n} + a^2\\Bigr)\\ }" },

      { k: "h3", t: "Case 2: Sum" },
      { k: "p", t: "This is the harder one, as you'll notice that unlike the February proof, this one cannot be determined by a simple substitution. Likewise, it's easy to see that there will be no real solutions to $x^n + a^n = 0$ where $n$ is even, so this factorization will not conform to the exact structure of the other cases." },
      { k: "p", t: "We start by considering:" },
      { k: "math", t: "x^n + a^n = 0 \\ \\implies\\ x = (-a^n)^{1/n} = a\\Bigl(\\cos\\tfrac{180^\\circ + 360k^\\circ}{n} + i\\sin\\tfrac{180^\\circ + 360k^\\circ}{n}\\Bigr)\\ \\text{for } k = 0,1,\\ldots,n-1." },
      { k: "p", t: "So, the factored form is:" },
      { k: "math", t: "x^n + a^n = \\prod_{k=0}^{n-1}\\Bigl(x - a(\\cos\\tfrac{180^\\circ + 360k^\\circ}{n} + i\\sin\\tfrac{180^\\circ + 360k^\\circ}{n})\\Bigr)\\ \\text{for any even } n." },
      { k: "p", t: "To simplify this further, we use the same strategy of trying to find $(k_1, k_2)$ pairs that result in arguments that are coterminal when the opposite of one is taken. To find these pairs, we have:" },
      { k: "math", t: "\\tfrac{180^\\circ + 360k_1^\\circ}{n} + \\tfrac{180^\\circ + 360k_2^\\circ}{n} = 360^\\circ" },
      { k: "p", t: "or $k_1 + k_2 = n - 1$. The pairs that satisfy this condition are $(0, n-1), (1, n-2), (2, n-3), \\ldots, (\\tfrac{n}{2} - 1, \\tfrac{n}{2})$. Just as expected, there are no excluded $k$ values corresponding to factors that yield real solutions." },
      { k: "p", t: "Following the same logic as in the even $n$ difference case and the odd $n$ cases," },
      { k: "math", t: "\\boxed{\\ x^n + a^n = \\prod_{k=0}^{n/2 - 1}\\Bigl(x^2 - 2ax\\cos\\tfrac{180^\\circ + 360k^\\circ}{n} + a^2\\Bigr)\\ \\text{for any even } n\\ }" },

      { k: "h", t: "New Applications" },
      { k: "p", t: "In the February article, I left as an exercise for the reader to prove that:" },
      { k: "math", t: "\\sum_{k=1}^{n}\\cos\\!\\left(\\tfrac{360n^\\circ}{2n+1}\\right) = -\\tfrac{1}{2}\\ \\text{for any } n \\in \\mathbb{N}." },
      { k: "p", t: "Essentially the correct approach was to use the other polynomial factorization for the sum/difference of odd powers (you could've used either to arrive at this answer), to solve for the given summation based on the constraint on coefficients. With the addition of the even sum/difference factorizations, one can similarly prove that" },
      { k: "math", t: "\\sum_{k=1}^{n}\\cos\\!\\left(\\tfrac{360k^\\circ}{2n+2}\\right) = 0\\ \\text{for any } n \\in \\mathbb{N}" },
      { k: "p", t: "using the other sum/difference polynomial factorization for even powers." },
      { k: "p", t: "Also interesting is that if you expand out more terms in my theorem's factorization and equate more coefficients, you can solve for more complicated trigonometric summations. Here are two examples that I'll again leave as exercises for the reader:" },
      { k: "math", t: "\\sum_{1 \\le j < k \\le n}\\cos\\!\\left(\\tfrac{360j^\\circ}{2n+1}\\right)\\cos\\!\\left(\\tfrac{360k^\\circ}{2n+1}\\right) = \\tfrac{1 - n}{4}\\ \\text{for any } n \\in \\mathbb{N}." },
      { k: "p", t: "And," },
      { k: "math", t: "\\sum_{1 \\le i < j < k \\le n}\\cos\\!\\left(\\tfrac{360i^\\circ}{2n+1}\\right)\\cos\\!\\left(\\tfrac{360j^\\circ}{2n+1}\\right)\\cos\\!\\left(\\tfrac{360k^\\circ}{2n+1}\\right) = \\tfrac{n - 5}{16}\\ \\text{for any } n \\in \\mathbb{N}." },
      { k: "p", t: "Note that these were both obtained using the odd $n$ power factorizations in the February article. What's so interesting about these discoveries is that both summations can be expressed as linear functions, one with positive slope, and one with negative slope, curiously. I imagine that expanding out more terms and examining similar summations using the newfound sum/difference of even powers factorizations may yield more of these functions. Perhaps they also follow some sort of rule as one goes down in power coefficients, though, this is just speculation." },

      { k: "h", t: "Conclusion" },
      { k: "p", t: "Unfortunately, I'm not sure if I'll be able to return to these discoveries for a little bit, as my summer internship is beginning very shortly and I'm swamped with college application business. Certainly, though, I will get to it as soon as I can!" },
    ],
    refs: [],
  },

  6: {
    heroSrc: "assets/articles/article-6.jpg",
    codeDownload: null,
    blocks: [
      { k: "h", t: "1. Introduction" },
      { k: "p", t: "The purpose of this paper is to derive a general formula for ordered sums of cosine products where the arguments progress in an arithmetic sequence. The paper begins by exploring an alternate form of the difference of odd powers, using this as a stepping stone to establish a connection with trigonometric identities. From there, the focus shifts to deriving the generalized formula for ordered sums of cosine products, supported by recursive relations and inductive proofs." },
      { k: "p", t: "The structure of the paper is as follows:" },
      { k: "list", items: [
        "**Difference of Odd Powers Alternate Form**: Introduces an alternative factorization of the difference of odd powers, setting up the trigonometric framework used later.",
        "**Equating Alternate Difference of Odd Powers Formula with Common One**: Proves the equivalence between the classical polynomial identity and the alternate form through term expansion and regrouping, then derives generalized coefficients for even and odd powered terms.",
        "**Odd $r$**: Establishes a recursive relationship for the derived coefficients of ODD-powered terms and validates a combinatorial closed-form formula through inductive reasoning.",
        "**Even $r$**: Establishes a recursive relationship for the derived coefficients of EVEN-powered terms and validates a combinatorial closed-form formula through inductive reasoning.",
        "**Conclusion**: Summarizes the key results and implies avenues for future research and application.",
      ]},

      { k: "h", t: "2. Difference of Odd Powers Alternate Form" },
      { k: "p", t: "We begin with the polynomial $y = x^{2q+1} - a^{2q+1}$, for $q \\in \\mathbb{N}_0$, and $a \\in \\mathbb{R}$. In order to factor such a polynomial, we will first find its zeros:" },
      { k: "math", t: "0 = x^{2q+1} - a^{2q+1} \\implies x^{2q+1} = a^{2q+1} \\implies x = \\bigl(a^{2q+1}\\bigr)^{\\tfrac{1}{2q+1}}" },
      { k: "p", t: "Using exponent rules to simplify $(a^{2q+1})^{1/(2q+1)}$ would eliminate any complex solutions to the equation. Therefore, we will instead use De Moivre's theorem to allow values of $x$ (including complex ones!) such that $y = 0 = x^{2q+1} - a^{2q+1}$." },
      { k: "p", t: "Since $a \\in \\mathbb{R}$, we have:" },
      { k: "math", t: "x = \\bigl(a^{2q+1}\\bigr)^{\\tfrac{1}{2q+1}} = |a^{2q+1}|^{\\tfrac{1}{2q+1}}\\!\\left(\\cos\\!\\tfrac{360t^{\\circ}}{2q+1} + i\\sin\\!\\tfrac{360t^{\\circ}}{2q+1}\\right) = a\\!\\left(\\cos\\!\\tfrac{360t^{\\circ}}{2q+1} + i\\sin\\!\\tfrac{360t^{\\circ}}{2q+1}\\right)" },
      { k: "p", t: "for $t \\in \\{0, 1, 2, \\ldots, 2q\\}$, and arguments in degree measure." },
      { k: "p", t: "Now, to obtain the factors of $y$, we have:" },
      { k: "math", t: "y = \\prod_{t=0}^{2q}\\!\\left(x - a\\!\\left(\\cos\\!\\tfrac{360t^{\\circ}}{2q+1} + i\\sin\\!\\tfrac{360t^{\\circ}}{2q+1}\\right)\\right)" },
      { k: "p", t: "But this can be simplified further. The argument in each factor, $\\tfrac{360t^{\\circ}}{2q+1}$, will yield angles $0^{\\circ}, \\tfrac{360(1)^{\\circ}}{2q+1}, \\tfrac{360(2)^{\\circ}}{2q+1}, \\ldots, \\tfrac{360(2q-1)^{\\circ}}{2q+1}, \\tfrac{360(2q)^{\\circ}}{2q+1}$. Note that, since $2q+1$ is odd, one can form $\\tfrac{2q}{2} = q$ distinct pairs of angles that sum to $360^{\\circ}$ utilizing values of $t$ that sum to $2q+1$." },
      { k: "p", t: "For instance, for $t=1$, $t=2q$, $\\tfrac{360(1)^{\\circ}}{2q+1} + \\tfrac{360(2q)^{\\circ}}{2q+1} = 360^{\\circ}$. Since pairs of angles sum to $360^{\\circ}$, for a given pair $(t_1, t_2)$, where $t_1 + t_2 = 2q + 1$:" },
      { k: "math", t: "\\tfrac{360t_1^{\\circ}}{2q+1} + \\tfrac{360t_2^{\\circ}}{2q+1} = 360^{\\circ} \\implies \\tfrac{360t_2^{\\circ}}{2q+1} = 360^{\\circ} - \\tfrac{360t_1^{\\circ}}{2q+1}" },
      { k: "p", t: "Therefore, $-\\tfrac{360t_1^{\\circ}}{2q+1}$ and $\\tfrac{360t_2^{\\circ}}{2q+1}$ are coterminal angles. By extent, for the same pair $(t_1, t_2)$, the factor $x - a(\\cos\\tfrac{360t_1^{\\circ}}{2q+1} + i\\sin\\tfrac{360t_1^{\\circ}}{2q+1})$ must accompany another factor," },
      { k: "math", t: "x - a\\!\\left(\\cos\\tfrac{360t_2^{\\circ}}{2q+1} + i\\sin\\tfrac{360t_2^{\\circ}}{2q+1}\\right) = x - a\\!\\left(\\cos\\tfrac{360t_1^{\\circ}}{2q+1} - i\\sin\\tfrac{360t_1^{\\circ}}{2q+1}\\right)" },
      { k: "p", t: "Now, we can group the factored expressions for $(t_1, t_2)$ together using a difference of squares:" },
      { k: "math", t: "\\left(x - a\\cos\\tfrac{360t_1^{\\circ}}{2q+1}\\right)^{2} - \\left(ia\\sin\\tfrac{360t_1^{\\circ}}{2q+1}\\right)^{2}" },
      { k: "p", t: "Expanding, and using the identity $\\cos^{2}(u) + \\sin^{2}(u) = 1$, we have $x^{2} - 2ax\\cos\\tfrac{360t_1^{\\circ}}{2q+1} + a^{2}$. For every given pair $(t_1, t_2)$ in the factored form of $y$, of which we know there are $q$, we can express the product of the $t_1$ and $t_2$ terms as $x^{2} - 2ax\\cos\\tfrac{360t_1^{\\circ}}{2q+1} + a^{2}$. This leads to the final factored form of $y$:" },
      { k: "math", t: "\\boxed{\\ y = x^{2q+1} - a^{2q+1} = (x - a)\\prod_{t=1}^{q}\\!\\left(x^{2} - 2ax\\cos\\tfrac{360t^{\\circ}}{2q+1} + a^{2}\\right)\\ }" },

      { k: "h", t: "3. Equating the Alternate Formula with the Common One" },
      { k: "p", t: "Replacing variables, we have the identity" },
      { k: "math", t: "a^{2q+1} - b^{2q+1} = (a - b)\\prod_{t=1}^{q}\\!\\left(a^{2} - 2ab\\cos\\tfrac{360t^{\\circ}}{2q+1} + b^{2}\\right),\\ \\forall q \\in \\mathbb{N}." },
      { k: "p", t: "There exists an equivalent form for this formula:" },
      { k: "math", t: "a^{2q+1} - b^{2q+1} = (a - b)\\!\\left(a^{2q} + a^{2q-1}b + a^{2q-2}b^{2} + \\cdots + a^{2}b^{2q-2} + ab^{2q-1} + b^{2q}\\right)\\ \\forall q \\in \\mathbb{N}." },
      { k: "p", t: "So we have the equivalence" },
      { k: "math", t: "\\prod_{t=1}^{q}\\!\\left(a^{2} - 2ab\\cos\\tfrac{360t^{\\circ}}{2q+1} + b^{2}\\right) = a^{2q} + a^{2q-1}b + a^{2q-2}b^{2} + \\cdots + ab^{2q-1} + b^{2q}." },
      { k: "p", t: "We can substitute $c_t = \\cos\\tfrac{360t^{\\circ}}{2q+1}$ in the LHS yielding" },
      { k: "math", t: "\\prod_{t=1}^{q}\\!\\bigl((a^{2} + b^{2}) - 2ab\\,c_t\\bigr) = a^{2q} + a^{2q-1}b + \\cdots + b^{2q}." },
      { k: "p", t: "Expanding the LHS as a sum over subsets and writing" },
      { k: "math", t: "\\sum_{1 \\le t_1 < t_2 < \\cdots < t_r \\le q} c_{t_1}c_{t_2}\\cdots c_{t_r} = C_{q,r},\\ \\forall q, r \\in \\mathbb{N}," },
      { k: "p", t: "the LHS becomes" },
      { k: "math", t: "\\sum_{r=0}^{q}(a^{2}+b^{2})^{q-r}\\,(-2ab)^{r}\\,C_{q,r}." },
      { k: "p", t: "Expanding the $(a^{2}+b^{2})^{q-r}$ component via the Binomial theorem and incorporating the $(ab)^{r}$ multiplier, we get a sum of $a^{2q-r}b^{r}$ terms. Regrouping by the power of $b$, the $(r+1)$th term in the expansion is, for odd $r$:" },
      { k: "math", t: "-\\Bigl[\\,2\\tbinom{q-1}{(r-1)/2}C_{q,1} + 8\\tbinom{q-3}{(r-1)/2 - 1}C_{q,3} + 32\\tbinom{q-5}{(r-1)/2 - 2}C_{q,5} + \\cdots + 2^{r-2}\\tbinom{q-(r-2)}{1}C_{q,r-2} + 2^{r}C_{q,r}\\,\\Bigr]\\,a^{2q-r}b^{r}" },
      { k: "p", t: "and for even $r$:" },
      { k: "math", t: "\\Bigl[\\,\\tbinom{q}{r/2} + 4\\tbinom{q-2}{r/2 - 1}C_{q,2} + 16\\tbinom{q-4}{r/2 - 2}C_{q,4} + \\cdots + 2^{r-2}\\tbinom{q-(r-2)}{1}C_{q,r-2} + 2^{r}C_{q,r}\\,\\Bigr]\\,a^{2q-r}b^{r}" },
      { k: "p", t: "where the top argument of the binomials iterates $-2$ across each term in the coefficients and the bottom argument iterates $-1$ across each term. Since both expressions equal $a^{2q-r}b^{r}$ with coefficient $1$ (by the equivalence we began with), we can develop recursive formulae for $C_{q,r}$." },

      { k: "h", t: "4. Odd $r$" },
      { k: "p", t: "All further calculations assume $r \\in \\{2i + 1 \\mid i \\in \\mathbb{N}\\}$. We first aim to develop a recursive formula for $C_{q,r}$ based on previous coefficients:" },
      { k: "math", t: "1 = -\\!\\left[2\\tbinom{q-1}{(r-1)/2}C_{q,1} + 8\\tbinom{q-3}{(r-1)/2 - 1}C_{q,3} + \\cdots + 2^{r}C_{q,r}\\right]" },
      { k: "math", t: "C_{q,r} = \\frac{-\\!\\left[\\,\\displaystyle\\sum_{m=0}^{(r-3)/2} 2^{2m+1} C_{q,2m+1}\\tbinom{q-1-2m}{(r-1)/2 - m}\\,\\right] + 1}{2^{r}}" },
      { k: "p", t: "We now assume an equivalent closed-form expression for $C_{q,r}$ (discovered initially through bulk computation)," },
      { k: "math", t: "C_{q,r} = \\frac{(-1)^{(r+1)/2}}{2^{r}}\\binom{q - 1 - (r-1)/2}{(r-1)/2}," },
      { k: "p", t: "which holds for all odd $r \\le k$. By induction, if we show that this formula holds for $k+2$, we'll have proven general equivalence. Note that $C_{q,1} = -\\tfrac{1}{2}$ for both formulae. This is our base case." },
      { k: "p", t: "First, we rewrite the proposed equation for $C_{q,r}$ with $r = 2m+1$:" },
      { k: "math", t: "C_{q,2m+1} = \\frac{(-1)^{m+1}}{2^{2m+1}}\\binom{q - 1 - m}{m}." },
      { k: "p", t: "Substituting into the recursive formula for $r = k+2$ and simplifying yields:" },
      { k: "math", t: "C_{q,k+2} = \\frac{-\\tfrac{1}{((k+1)/2)!}\\!\\left[\\,\\displaystyle\\sum_{m=0}^{(k-1)/2}(-1)^{m+1}\\tbinom{(k+1)/2}{m}\\!\\prod_{n=1}^{(k+1)/2}(q - n - m)\\,\\right] + ((k+1)/2)!}{2^{k+2}}" },
      { k: "p", t: "We now simplify the sum in the numerator. The approach relies on shifting the $m$-offset within the intra-sum $(q - n - m)$ products to a common $(q - n - (k+1)/2)$ so the product can be factored out of the sum. That requires a correction term $P_m$. We separate the $q$-independent constant from the shift and call the strictly $q$-dependent part $Q_m$:" },
      { k: "math", t: "\\sum_{m=0}^{(k-1)/2}(-1)^{m+1}\\tbinom{(k+1)/2}{m}\\prod_{n=1}^{(k+1)/2}(q - n - m) = \\left[\\prod_{n=1}^{(k+1)/2}\\!\\left(q - n - \\tfrac{k+1}{2}\\right)\\right]\\!\\left[\\sum_{m=0}^{(k-1)/2}(-1)^{m+1}\\tbinom{(k+1)/2}{m}\\right] + P_m" },
      { k: "p", t: "$P_m$ must cancel the shift to a uniform offset of $(k+1)/2$. Therefore," },
      { k: "math", t: "P_m = \\sum_{m=1}^{(k-1)/2}\\!\\left[\\sum_{1 \\le n_1 < \\cdots < n_m \\le (k+1)/2}\\prod_{j=1}^{m}\\!\\left(q - n_j - \\tfrac{k+1}{2}\\right)\\right]\\!\\left[\\sum_{n=0}^{(k-1)/2}\\!\\left(\\tfrac{k+1}{2} - n\\right)^{(k+1)/2 - m}\\!(-1)^{n+1}\\tbinom{(k+1)/2}{n}\\right] + \\sum_{m=0}^{(k-1)/2}\\!\\left(\\tfrac{k+1}{2} - m\\right)^{(k+1)/2}\\!(-1)^{m+1}\\tbinom{(k+1)/2}{m}" },
      { k: "p", t: "Note that both the second internal summation of $Q_m$ and the constant extracted from $P_m$ are very similar to the formula for Stirling Numbers of the second kind, $S(a, b)$, which denotes the number of ways to partition a set of $a$ objects into $b$ non-empty subsets:" },
      { k: "math", t: "S(a, b) = \\frac{1}{b!}\\sum_{i=0}^{b}(-1)^{b-i}\\tbinom{b}{i}\\,i^{a} = \\begin{cases} 0 & \\text{if } a < b, \\\\ 1 & \\text{if } a = b. \\end{cases}" },
      { k: "p", t: "Re-indexing the second internal summation of $Q_m$ in the RHS with $n = (k+1)/2 - i$, we get $-((k+1)/2)!\\,S((k+1)/2 - m,\\,(k+1)/2)$. Since $m > 0$ and therefore $(k+1)/2 - m < (k+1)/2$ for all terms in $P_m$, the inner sum $S(\\cdot, \\cdot) = 0$, collapsing the whole contribution of $P_m$'s first component to $0$." },
      { k: "p", t: "Note too that the constant term extracted from $P_m$ is simply $-((k+1)/2)!\\,S((k+1)/2 - m,\\,(k+1)/2)$ at $m = 0$, so" },
      { k: "math", t: "\\sum_{m=0}^{(k-1)/2}\\!\\left(\\tfrac{k+1}{2} - m\\right)^{(k+1)/2}\\!(-1)^{m+1}\\tbinom{(k+1)/2}{m} = -\\!\\left(\\tfrac{k+1}{2}\\right)!\\,S\\!\\left(\\tfrac{k+1}{2}, \\tfrac{k+1}{2}\\right) = -\\!\\left(\\tfrac{k+1}{2}\\right)!." },
      { k: "p", t: "Simplifying the first term is relatively straightforward. By the Binomial Expansion formula," },
      { k: "math", t: "\\sum_{m=0}^{(k-1)/2}(-1)^{m+1}\\tbinom{(k+1)/2}{m} = -(1 - 1)^{(k+1)/2} + (-1)^{(k+1)/2} = (-1)^{(k+1)/2}." },
      { k: "p", t: "Thus, the first term becomes $(-1)^{(k+1)/2}\\prod_{n=1}^{(k+1)/2}\\!\\left(q - n - \\tfrac{k+1}{2}\\right)$. Plugging back into $C_{q,k+2}$:" },
      { k: "math", t: "C_{q,k+2} = \\frac{-\\tfrac{1}{((k+1)/2)!}\\!\\left[(-1)^{(k+1)/2}\\!\\prod_{n=1}^{(k+1)/2}\\!\\left(q - n - \\tfrac{k+1}{2}\\right) - \\left(\\tfrac{k+1}{2}\\right)!\\right] + \\left(\\tfrac{k+1}{2}\\right)!}{2^{k+2}} = \\frac{(-1)^{(k+3)/2}}{2^{k+2}}\\binom{q - 1 - (k+1)/2}{(k+1)/2}," },
      { k: "p", t: "thus showing that our proposed formula $C_{q,r}$ holds for $r = k+2$ and justifying our inductive reasoning. To summarize, for $r \\in \\{2i+1 \\mid i \\in \\mathbb{N}\\}$, $q \\in \\mathbb{N}$:" },
      { k: "math", t: "\\boxed{\\ C_{q,r} = \\sum_{1 \\le t_1 < t_2 < \\cdots < t_r \\le q}\\prod_{j=1}^{r}\\cos\\!\\left(\\tfrac{360t_j^{\\circ}}{2q+1}\\right) = \\frac{(-1)^{(r+1)/2}}{2^{r}}\\binom{q - 1 - (r-1)/2}{(r-1)/2}\\ }" },
      { k: "p", t: "An intriguing formula comparing ordered sums of cosine products to alternating binomial coefficients decreasing exponentially in value. Now let's do it for the even $r$ case." },

      { k: "h", t: "5. Even $r$" },
      { k: "p", t: "This case follows nearly the same logic. All further calculations assume $r \\in \\{2i \\mid i \\in \\mathbb{N}_{0}\\}$. We first aim to develop a recursive formula for $C_{q,r}$ based on previous coefficients:" },
      { k: "math", t: "1 = \\tbinom{q}{r/2} + 4\\tbinom{q-2}{r/2 - 1}C_{q,2} + 16\\tbinom{q-4}{r/2 - 2}C_{q,4} + \\cdots + 2^{r-2}\\tbinom{q-(r-2)}{1}C_{q,r-2} + 2^{r}C_{q,r}" },
      { k: "math", t: "C_{q,r} = \\frac{-\\displaystyle\\sum_{m=0}^{(r-2)/2} 2^{2m} C_{q,2m}\\tbinom{q-2m}{r/2 - m} + 1}{2^{r}}" },
      { k: "p", t: "We now assume an equivalent closed-form expression (also discovered through bulk computation):" },
      { k: "math", t: "C_{q,r} = \\frac{(-1)^{r/2}}{2^{r}}\\binom{q - r/2}{r/2}," },
      { k: "p", t: "which holds for all even $r \\le k$. By induction, if we show that this formula holds for $k+2$, we'll have proven general equivalence. Note $C_{q,0} = 1$ for both formulae. This is our base case." },
      { k: "p", t: "Substituting $C_{q,2m} = \\tfrac{(-1)^{m}}{2^{2m}}\\binom{q-m}{m}$ into the recursive formula for $r = k+2$ and simplifying yields, by the identical Stirling-number argument and Binomial expansion:" },
      { k: "math", t: "C_{q,k+2} = \\frac{-\\tfrac{1}{((k+2)/2)!}\\!\\left[(-1)^{k/2}\\!\\prod_{n=0}^{k/2}\\!\\left(q - n - \\tfrac{k+2}{2}\\right) + \\left(\\tfrac{k+2}{2}\\right)!\\right] - \\left(\\tfrac{k+2}{2}\\right)!}{2^{k+2}} = \\frac{(-1)^{(k+2)/2}}{2^{k+2}}\\binom{q - (k+2)/2}{(k+2)/2}," },
      { k: "p", t: "Thus showing that our proposed formula $C_{q,r}$ holds for $r = k+2$ and justifying our inductive reasoning. To summarize, for $r \\in \\{2i \\mid i \\in \\mathbb{N}_0\\}$, $q \\in \\mathbb{N}$:" },
      { k: "math", t: "\\boxed{\\ C_{q,r} = \\sum_{1 \\le t_1 < \\cdots < t_r \\le q}\\prod_{j=1}^{r}\\cos\\!\\left(\\tfrac{360t_j^{\\circ}}{2q+1}\\right) = \\frac{(-1)^{r/2}}{2^{r}}\\binom{q - r/2}{r/2}\\ }" },

      { k: "h", t: "6. Conclusion" },
      { k: "p", t: "This paper has successfully derived a closed-form general formula for the ordered sums of cosine products where the arguments progress in an arithmetic sequence. These results connect the sums of cosine products to alternating binomial coefficients, which decay exponentially, thus highlighting a combinatorial aspect within trigonometric identities. The study also uncovered connections to Stirling numbers of the second kind, further emphasizing the deep combinatorial structure underlying these sums. This research not only simplifies the evaluation of such sums but also lays the groundwork for future explorations into related mathematical fields \u2014 potential extensions could involve exploring other trigonometric identities or applying these findings to problems in combinatorics and analysis." },
      { k: "p", t: "Worked examples recovered from the general formula: $C_{q,1} = -\\tfrac{1}{2}$ (Article 1 conjecture); $C_{q,2} = \\tfrac{1-q}{4}$ and $C_{q,3} = \\tfrac{q-5}{16}$ (Article 5 exercises)." },
    ],
    refs: [
      ["Art of Problem Solving \u2014 Sum and Difference of Powers.", "https://artofproblemsolving.com/wiki/index.php/Sum_and_difference_of_powers"],
      ["Wikipedia \u2014 Stirling numbers of the second kind.", "https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind"],
      ["Wikipedia \u2014 Binomial theorem.", "https://en.wikipedia.org/wiki/Binomial_theorem"],
    ],
  },

  7: {
    heroSrc: "assets/articles/article-7.jpg",
    codeDownload: "CAP.py",
    blocks: [
      { k: "p", t: "**The Confluence Analysis Program: A User-Friendly Tool for Automated Cell Confluence Measurement and Visualization.** Abraham Lobsenz$^{1}$ and Paul Seidler$^{2,*}$. Posted 12 August 2024. Preprints.org, doi:10.20944/preprints202408.0786.v1. Keywords: confluency; bioinformatics; cell segmentation; high-throughput screening." },
      { k: "p", t: "$^{1}$ Bridge Undergraduate Science Program, Bridge Institute, USC Michelson Center for Convergent Bioscience, University of Southern California, Los Angeles, CA 90089. $^{2}$ Department of Pharmacology and Pharmaceutical Sciences, USC Mann School of Pharmacy and Pharmaceutical Sciences, University of Southern California, Los Angeles, CA 90089. *Correspondence: pseidler@usc.edu." },

      { k: "h", t: "Abstract" },
      { k: "p", t: "Measuring cell confluence in high-throughput screening of pharmaceutics, cell culture monitoring, cancer research, and industrial applications requires quantitative and standardizable measures to minimize subjective observations and increase throughput [1\u201312]. Over the past half-century, non-invasive specialized programs have been created to quantitatively assess cell confluence, and some software tools exist to meet these needs [1, 4\u20139]. However, many of these tools are expensive, computationally-demanding, or inaccessible to non-experts [1, 6]. With the assistance of generative artificial intelligence, we have developed the Confluence Analysis Program (CAP), a modern tool designed to be precise, interactive, and user-friendly. CAP is written entirely in Python and runs in any command-line interface (CLI), including Terminal (OS) and Command Prompt (Windows). In addition to fetching all necessary external libraries automatically and prompting drag-and-drop image retrieval, CAP features live visual comparison of cell mass identification to the original image assay. Our results demonstrate robust performance of CAP on fluorescent micrographs of varying confluences ranging from low to high. CAP is provided as a free resource, accessible in the Supplementary Materials." },

      { k: "h", t: "Introduction" },
      { k: "p", t: "Cell confluence assays are critical to a wide range of scientific applications, including pharmaceutics, cell culture monitoring, cancer research, and bioreactor maintenance [2\u20134, 8, 10, 11]. These assays measure the percentage of the surface area covered by adherent cells, providing valuable insights into cell growth, proliferation, and behavior [1\u201312]." },
      { k: "p", t: "Few modern applications to measure cell confluence are open-source, interactive, accessible to non-experts, and have limited computational demands. Addressing this gap, we have developed the Confluence Analysis Program (CAP). Written entirely in Python, CAP operates seamlessly in any command-line interface (CLI), including Terminal on macOS and Command Prompt on Windows. CAP allows users to easily retrieve images through a drag-and-drop interface. Additionally, it features live visual comparisons of cell mass identification to the original image assay, enhancing the user's ability to verify and adjust measurements in real-time. All necessary external libraries are automatically installed if not found on your computer at runtime. The only manual installation steps are downloading Python3 at Python.org (make sure to download the appropriate version for your system), and perhaps the Pip package if not already installed (see Methods section for additional installation and run details)." },
      { k: "p", t: "In this study, we aimed to develop and test CAP. Our work demonstrates that CAP is an effective tool with exceptional ease of use and widespread research applications for cell confluence measurements, which are commonplace in academic and industrial science laboratories." },

      { k: "h", t: "Methodological Development" },
      { k: "p", t: "CAP performs cell segmentation analysis to estimate cell confluency percentage as the surface area occupied by detected cell bodies, in alignment with standard image processing techniques for this application [1, 9]. Of note, several features were implemented in CAP with the intention of optimizing runtime." },
      { k: "p", t: "CAP first reads images within an input folder and converts them to grayscale for further processing. To enhance processing speed and efficiency, the images are first compressed using a specialized function before any segmentation analysis. The first crucial step involves adaptive thresholding, a technique used to convert grayscale images into binary images. In this process, each pixel is compared to the mean or weighted mean of its neighborhood, and a threshold is applied to determine whether the pixel belongs to the foreground (cell) or background. The **Block Size** parameter controls the size of the neighborhood area used for this comparison. Smaller block sizes make the thresholding more sensitive to local variations in intensity, which is useful for images with uneven lighting or varying cell densities. Conversely, larger block sizes provide a more global threshold, suitable for images with more uniform intensity distribution. The program uses adaptive Gaussian thresholding, which considers the weighted sum of neighborhood values minus a constant to determine the threshold for each pixel." },
      { k: "p", t: "After thresholding, the binary image often contains noise and small gaps within cell regions. To address this, morphological operations are applied to improve the accuracy of cell detection. The primary morphological operation used is closing, which involves dilation followed by erosion. Dilation adds pixels to the boundaries of cell regions, helping to close small gaps and connect disjointed cell parts. Erosion, on the other hand, removes pixels from the boundaries, refining the overall shape and removing small noise particles. The size of the kernel used in these operations is controlled by the **Mask Fill** parameter, where a larger kernel results in more connected and filled-in cell areas, representing higher confluence. Additionally, the **Mask Iterations** parameter specifies the number of times these morphological operations are applied. More iterations result in a smoother and cleaner binary mask, but excessive iterations can cause over-merging of close objects. Therefore, adjusting this parameter allows users to balance between connecting cell regions and maintaining individual cell boundaries." },
      { k: "p", t: "To further improve efficiency, CAP uses **numba**, a just-in-time compiler, to accelerate the removal of small objects based on area. This optimization significantly speeds up the processing time for large images or datasets. Following morphological processing, CAP performs connected components analysis to identify individual cell regions. During this step, each connected component (potential cell) is labeled, and its area is calculated. To filter out noise and small artifacts, a threshold based on the **Minimum Area** parameter is applied. Any objects below this area threshold are removed from the binary mask, ensuring that only significant cell regions are considered in the final confluence measurement. If cell confluence is calculated to be above 3%, CAP includes an additional post-processing step where pixels are filled or removed based on local density, further enhancing the accuracy of cell detection. Figure 1 shows a flowchart describing CAP's processing steps." },
      { k: "p", t: "For handling multiple images, CAP leverages parallel computing through the **ProcessPoolExecutor**. This approach allows concurrent processing of images, drastically reducing the overall time required for analysis in high-throughput scenarios. The total area covered by cells is then calculated by summing the pixels in the binary mask, and this value is expressed as a percentage of the total image area, providing the cell confluence measurement. This comprehensive and efficient pipeline ensures users are easily and rapidly able to select optimized parameters in CAP and execute batch confluence measurements for a wide range of cell types and applications." },
      { k: "fig", src: "", caption: "Figure 1. Flowchart of CAP processing steps. The flowchart diagram is reproduced from the preprint PDF; download the Python source below and run it against a folder of your own images to reproduce the full pipeline." },

      { k: "h", t: "Results" },
      { k: "p", t: "In order to validate the functionality of CAP, we empirically evaluated its measurements of various confluences of cultured HEK293 cells and fluorescent biosensor cells. Eight different two-fold dilutions ranging from 1:500 to 1:4 of HEK293 were prepared using Dulbecco's Modified Eagle Medium (DMEM) supplemented with 10% Fetal Bovine Serum (FBS), 1\u00D7 GlutaMAX, and 1\u00D7 Penicillin-Streptomycin. Two-fold dilutions were pipetted to each row of a 96-well plate. After 3 days, nuclei were stained with Hoechst 33342 and analyzed using a fluorescence microscope. As an additional test, fluorescent biosensor cells expressing yellow fluorescent protein (YFP) were also analyzed. Figure 2 shows the sample wells along with the cell mask and estimated confluence generated by CAP." },
      { k: "fig", src: "", caption: "Figure 2. (A) Plated HEK293 cells stained with Hoechst 33342. Analysis parameters: mask fill 3, minimum area 0, block size 5, mask iterations 3. (B) Plated fluorescent biosensor cells analyzed with mask fill 2, minimum area 1000, block size 7, mask iterations 3. Panels reproduced from the preprint." },
      { k: "p", t: "As evidenced in results shown in Figure 2, CAP will estimate cell confluency for a variety of staining methods and cell confluences. Using a laptop, CAP analyzed 147 cell images in 4 minutes and 57 seconds, corresponding to an average image processing rate of 2 seconds per image, significantly improved from the rate of 13 seconds per image in other modern algorithms [4]." },

      { k: "h", t: "Discussion" },
      { k: "p", t: "CAP provides a practical and efficient solution for measuring cell confluence, an essential metric in various biological research domains [2\u20134, 8, 10, 11]. CAP's user-friendly interactive design, limited computation demands, and robust functionality make it a valuable tool for researchers in these domains." },
      { k: "p", t: "In pharmaceutics, precise confluence measurements are crucial for evaluating the efficacy of drug candidates on cultured cells. In high-throughput drug screening, where thousands of compounds are tested for cytotoxicity or proliferation effects, accurate confluence data ensures reliable assessment of cell health and response to treatments [12]. CAP's computationally optimized processing allows researchers to quickly assess cell confluence for large quantities of images, enhancing the efficiency of the screening process. Additionally, live image updates responding to parameter changes boost user confidence." },
      { k: "p", t: "In bioreactor research and manufacturing, effective confluence measures are crucial to maintaining optimal production levels [8]. Accurate confluence measurements ensure that cell cultures are at the right stage for harvesting or further processing." },
      { k: "p", t: "In cancer research, confluence measurements are used to study tumor cell growth behavior and the effects of potential therapeutics. Lobo et al. (2024) investigated Argonaute (AGO) protein, an RNA silencing protein crucial in regulating cell growth, within a variety of cell lines, demonstrating the effect of cell confluence on AGO2 expression [2]. CAP's ability to provide precise confluence data through real-time parameter adjustments enhances researchers' ability to evaluate the efficacy and validity of such studies." },
      { k: "p", t: "Cell culture monitoring, in general, benefits from accurate confluence measurements to maintain optimal growth conditions and ensure experimental consistency. Freshney (2010) emphasizes the importance of routine confluence monitoring to prevent overgrowth and ensure reproducibility across experiments [11]. CAP's live visual comparison feature and adjustable parameters facilitate accurate monitoring, helping researchers maintain healthy cell cultures and avoid common issues such as overconfluence or insufficient growth." },

      { k: "h", t: "Conclusions" },
      { k: "p", t: "While CAP is not revolutionary, it fills a crucial gap by providing a free, modern, computationally-ideal, and user-friendly tool for cell confluence measurement. Its application spans multiple research domains, improving the accuracy and efficiency of experiments in pharmaceutics, cancer research, regenerative medicine, and general cell culture monitoring. By simplifying the confluence measurement process, CAP supports the advancement of research and contributes to the reliability of experimental outcomes." },

      { k: "h", t: "Instructions" },
      { k: "h3", t: "Download Python" },
      { k: "p", t: "Go to [python.org](https://www.python.org/downloads/) and download the appropriate version of Python3." },
      { k: "h3", t: "Install / Check Installation of Pip" },
      { k: "p", t: "Run one of the following commands in your Command-Line Interface (CLI):" },
      { k: "code", lang: "bash", t: "# macOS\npython -m ensurepip --upgrade\n\n# Windows\npy -m ensurepip --upgrade" },
      { k: "h3", t: "Downloading the Script" },
      { k: "p", t: "Download the `CAP.py` file linked below, place it in the desired file directory." },
      { k: "h3", t: "Running the Script" },
      { k: "p", t: "Launch your preferred CLI such as Terminal for macOS, or Command Prompt for Windows. Within your CLI, navigate to the file directory containing `CAP.py`. Then, run the script." },
      { k: "h3", t: "File Provision" },
      { k: "p", t: "The program will check that all necessary external libraries are installed (and install them if not). Then, it will prompt you to enter a FOLDER with images of type `.jpg`, `.jpeg`, `.png`, `.bmp`, `.tiff`, `.tif`, or `.gif`." },
      { k: "h3", t: "Pop-up Preview Window" },
      { k: "p", t: "After supplying the path to the relevant folder, a pop-up window will emerge displaying an image within the folder on the left, and the cell mask on the right. To the left are four adjustable parameters that should help you align the cell mask with perceived cell presence in the original image. They are each described below:" },
      { k: "list", items: [
        "**Mask Fill**: controls the size of the kernel used in morphological operations (such as closing) applied to the binary image after thresholding. Higher values result in more connected and filled-in areas, representing higher confluence. Initialized to **3** on runtime.",
        "**Minimum Area**: sets the threshold for the smallest area a detected object (in this case, a cell) must have to be considered in the mask. Any objects below this area will be removed, helping filter out noise and small artifacts. Initialized to **1,000** on runtime.",
        "**Block Size**: controls the size of the neighborhood area used for adaptive thresholding. Smaller block sizes make the thresholding more sensitive to local variations in intensity. Initialized to **7** on runtime.",
        "**Mask Iterations**: specifies the number of iterations for morphological operations. More iterations result in a more smoothed and cleaned-up mask, but can also cause more merging of close objects. Initialized to **3** on runtime.",
      ]},
      { k: "h3", t: "Saving Results" },
      { k: "p", t: "After finding suitable parameters, click the 'Save' button in the bottom right corner to process every image in the folder and save the calculated confluences to a tab-delimited text file within the input folder called `ConfluenceResults.txt`. For larger input folders (100+ images), this saving process may take a few minutes. Within your CLI window, there is a progress bar that will measure time elapsed, time expected until completion, number of images processed, and the average processing time for each image. Don't be alarmed if the progress bar initially shows very high expected completion times \u2014 we have found that it tends to update non-linearly." },

      { k: "h", t: "Acknowledgments" },
      { k: "p", t: "We would like to thank the USC Bridge Undergraduate Science (BUGS) Program for funding this work as part of a summer research project. Additionally, we would like to acknowledge the role of generative AI, ChatGPT particularly, in code development and troubleshooting." },
    ],
    refs: [
      ["Busschots, S., O'Toole, S., O'Leary, J. J., & Stordal, B. (2015). Non-invasive and non-destructive measurements of confluence in cultured adherent cell lines. MethodsX, 2, 8\u201313.", "https://doi.org/10.1016/j.mex.2014.11.002"],
      ["Lobo, V., Shcherbinina, E., Westholm, J.O. et al. (2024). Integrative transcriptomic and proteomic profiling of the effects of cell confluency on gene expression. Sci Data 11, 617.", "https://doi.org/10.1038/s41597-024-03465-z"],
      ["Hur, S. S., del \u00C1lamo, J. C., Park, J. S., & Chien, S. (2012). Roles of cell confluency and fluid shear in 3-dimensional intracellular forces in endothelial cells. PNAS 109(28), 11110\u201311115.", "https://doi.org/10.1073/pnas.1207326109"],
      ["Shamhan, M., Idris, A. S., Toha, S. F., Daud, M. F., Idris, I. M., & Malik, H. (2023). An automated approach for fibroblast cell confluency characterisation and sample handling using AIoT for bio-research and bio-manufacturing. Cogent Engineering 10(1).", "https://doi.org/10.1080/23311916.2023.2240087"],
      ["CellProfiler.", "https://cellprofiler.org/"],
      ["Malik, H., et al. (2023). A review of open-source image analysis tools for mammalian cell culture: algorithms, features and implementations. PeerJ Computer Science 9:e1364.", "https://doi.org/10.7717/peerj-cs.1364"],
      ["Logos Biosystems (2020). Monitoring confluency of adherent cells in multi-well plates using the CELENA\u00AE X High Content Imaging System.", "https://logosbio.com/"],
      ["Farrell, C. J., et al. (2016). Cell confluency analysis on microcarriers by micro-flow imaging. Cytotechnology 68(6), 2469\u20132478.", "https://doi.org/10.1007/s10616-016-9967-0"],
      ["G., M., & Hidalgo, A. (2011). Image Processing Methods for Automatic Cell Counting In Vivo or In Situ Using 3D Confocal Microscopy. InTech.", "https://doi.org/10.5772/23147"],
      ["Chiu, C.-H., Leu, J.-D., Lin, T.-T., Su, P.-H., Li, W.-C., Lee, Y.-J., & Cheng, D.-C. (2020). Systematic quantification of cell confluence in human normal oral fibroblasts. Applied Sciences 10(24), 9146.", "https://doi.org/10.3390/app10249146"],
      ["Freshney, R. I. (2010). Culture of Animal Cells: A Manual of Basic Technique and Specialized Applications. Wiley-Blackwell.", "https://onlinelibrary.wiley.com/doi/book/10.1002/9780470649367"],
      ["Xue, Z., et al. (2023). Proteomics reveals that cell density could affect the efficacy of drug treatment. Biochemistry and Biophysics Reports 33, 101403.", "https://doi.org/10.1016/j.bbrep.2022.101403"],
      ["Preprint record (doi:10.20944/preprints202408.0786.v1).", "https://www.preprints.org/manuscript/202408.0786/v1"],
    ],
  },

  8: {
    heroSrc: "assets/articles/article-8.jpg",
    codeDownload: "GradientDescent.py",
    blocks: [
      { k: "h3", t: "Single-Variable Calc Refresh" },
      { k: "p", t: "When you take a basic calculus course, you learn how to find where a function $f(x)$ reaches its local minimum (or maximum) by setting its derivative $f'(x)$ to zero. At points where the derivative is zero, the function is either a local maximum, a local minimum, or a saddle point (neither a max nor a min). We often decide which case it is by checking the second derivative or performing more extensive tests." },

      { k: "h3", t: "Going to Higher Dimensions" },
      { k: "p", t: "Once we move into multiple variables — like a function $f(\\mathbf{x})$ with $\\mathbf{x} = (x_1, x_2, \\ldots, x_n)$ — we use the gradient instead of a single derivative. The gradient is simply the vector of partial derivatives. You can think of it as an arrow that points along the steepest slope of the function in an $n$-dimensional space." },

      { k: "h", t: "What is Gradient Descent?" },
      { k: "p", t: "Gradient Descent is an algorithm that repeatedly tweaks the parameters $\\theta$ of your model (or function) in the direction that reduces your loss (sometimes also called cost) the most at every step. If you imagine a hilly landscape, gradient descent is like walking downhill in small steps until you (hopefully) reach a valley. The size of these steps is extremely important — if they are too large, you can end up leaping right over the valley and climbing another hill instead." },
      { k: "p", t: "Suppose you have a function $J(\\theta)$ you want to minimize. If $\\theta$ is a single number, you use its ordinary derivative. If $\\theta$ is a vector, the concept is identical but you use a gradient. You start by picking an initial guess $\\theta^{(0)}$, then repeatedly update $\\theta$ according to:" },
      { k: "math", t: "\\theta^{(k+1)} = \\theta^{(k)} - \\alpha\\,\\nabla_\\theta J(\\theta^{(k)})" },
      { k: "p", t: "where $\\alpha$ is called the learning rate. This learning rate decides how big your step is each time." },

      { k: "h3", t: "Example" },
      { k: "p", t: "As a simple illustration, consider minimizing the function $z = x^2 + y^2$. It's clear that the minimum is at $(x, y) = (0, 0)$. If you start at $(3, 3)$ with a learning rate $\\alpha = 0.1$, the algorithm repeatedly steps you closer to $(0, 0)$. After about fifteen iterations, you'll find yourself very near the origin, at $(0.106, 0.106)$, which is practically zero for many applications." },
      { k: "fig", src: "assets/articles/image1.png", caption: "Vanilla gradient descent on $z = x^2 + y^2$, starting at $(3, 3)$ with $\\alpha = 0.1$." },

      { k: "h", t: "How Does Adam Improve on Vanilla Gradient Descent?" },
      { k: "p", t: "Adam (Adaptive Moment Estimation) addresses common pitfalls in 'vanilla' gradient descent. These include oscillating around minima, getting stuck on saddle points, and extremely slow convergence in shallow regions of the loss surface. Adam combines two key ideas — momentum and RMSProp — into a single optimizer." },

      { k: "h3", t: "Momentum: Smoothed-Out Gradients" },
      { k: "p", t: "Plain gradient descent only considers the current gradient. If this gradient is noisy or misleading for just one step, your parameter update can overshoot or head in an unhelpful direction. Momentum introduces an exponentially decaying average of past gradients. Recent gradients get the most weight, older gradients still have some influence (though less so), and this 'memory' of past updates helps reduce jittery behavior. Formally, the momentum term $m_t$ is computed as:" },
      { k: "math", t: "m_t = \\beta_1\\,m_{t-1} + (1 - \\beta_1)\\,g_t" },
      { k: "p", t: "where $g_t$ is the gradient at step $t$ and $\\beta_1$ (often around 0.9) is the decay rate determining how quickly older gradient terms fade away." },

      { k: "h3", t: "Bias Correction for Momentum" },
      { k: "p", t: "At the very beginning (when $t = 1, 2, \\ldots$ is still small), $m_t$ is too small because it started at zero. To compensate, we apply a bias correction:" },
      { k: "math", t: "m_t^{\\text{corrected}} = \\tfrac{m_t}{1 - \\beta_1^t}" },
      { k: "p", t: "This scaling essentially corrects the fact that you had no 'past' gradients at initialization, giving the momentum an appropriate boost so it reflects the actual average of recent gradients." },

      { k: "h3", t: "RMSProp: Scaling by Squared Gradients" },
      { k: "p", t: "RMSProp considers not just the gradient but the square of the gradient. The reason is that if a particular parameter consistently has large gradients, you might want to dampen your updates for that parameter to avoid wild oscillations. Conversely, if the gradients for another parameter remain small, you might want to make larger adjustments. You achieve this by keeping an exponentially weighted average of the squared gradients:" },
      { k: "math", t: "v_t = \\beta_2\\,v_{t-1} + (1 - \\beta_2)\\,g_t^2" },
      { k: "p", t: "where $\\beta_2$ is another decay factor, often set around 0.999, and $v_t$ accumulates the history of squared gradients." },

      { k: "h3", t: "Bias Correction for $v_t$" },
      { k: "p", t: "Similar to $m_t$, the value of $v_t$ will be artificially small when $t$ is small because of the zero initialization. So we correct it with:" },
      { k: "math", t: "v_t^{\\text{corrected}} = \\tfrac{v_t}{1 - \\beta_2^t}" },
      { k: "p", t: "This ensures that $v_t$ isn't stuck at lower values just because the optimizer started at zero." },

      { k: "h3", t: "Putting It All Together: Adam's Update Step" },
      { k: "p", t: "Adam uses both momentum ($m_t$) and this RMSProp-like term ($v_t$) to update your parameters. The update rule for $\\theta_t$ is:" },
      { k: "math", t: "\\theta_t = \\theta_{t-1} - \\tfrac{\\alpha}{\\sqrt{v_t^{\\text{corrected}}} + \\epsilon}\\,m_t^{\\text{corrected}}" },
      { k: "p", t: "where $\\alpha$ is the base learning rate, $m_t^{\\text{corrected}}$ is the bias-corrected momentum term, $v_t^{\\text{corrected}}$ is the bias-corrected squared-gradient term, and $\\epsilon$ (often $10^{-8}$) is a small constant to avoid dividing by zero. The division by $\\sqrt{v_t^{\\text{corrected}}} + \\epsilon$ effectively gives each parameter $\\theta_i$ its own adaptive learning rate based on the recent history of its gradients." },

      { k: "h3", t: "Visual Example with a More Difficult Surface" },
      { k: "p", t: "If you look at the next figure, you'll see a scenario similar to the earlier demonstration of vanilla gradient descent, but this time the function is $z = 0.1 x^2 + y^2$. We start at $(3, 3)$ and move toward the minimum at $(0, 0)$. Plain gradient descent can show noticeable oscillations when the curvature in the $x$-direction is different from the curvature in the $y$-direction. Adam, shown in the other figure, tends to navigate this terrain more smoothly, with fewer jolts or drastic overshoots. You can observe that its path is far less jittery, converging more directly toward the origin." },
      { k: "fig", src: "assets/articles/image2.png", caption: "Vanilla gradient descent on the anisotropic $z = 0.1 x^2 + y^2$ — note the oscillations along $y$." },
      { k: "fig", src: "assets/articles/image3.png", caption: "Adam on the same surface — smoother, more direct path to the origin." },

      { k: "h", t: "Conclusion" },
      { k: "p", t: "Adam is a powerful extension of gradient descent that incorporates both the momentum of past gradients and an adaptive scaling of updates. It often converges more quickly and is less sensitive to hyperparameter choices. Although no single optimization algorithm works perfectly for every problem, Adam has become a go-to method in many machine learning frameworks because it handles a wide range of tricky optimization challenges gracefully." },
    ],
    refs: [],
  },
  9: {
    heroSrc: null,
    topActions: [
      { label: "Read on arXiv",      href: "https://arxiv.org/abs/2604.23050", primary: true },
      { label: "Download PDF",       href: "https://arxiv.org/pdf/2604.23050", primary: false },
    ],
    blocks: [
      { k: "p", t: "**Co-authored with Tristan Phillips** (Department of Mathematics, Dartmouth College). Submitted to the arXiv on **April 24, 2026**; revised April 28, 2026. arXiv identifier [2604.23050](https://arxiv.org/abs/2604.23050), primary class math.NT (Number Theory)." },

      { k: "h", t: "Abstract" },
      { k: "p", t: "We study lattice point visibility along polynomial lines of sight and prove the Visibility Density Conjecture of Chaubey and Pandey for a large class of polynomials." },

      { k: "h", t: "What this paper is about" },
      { k: "p", t: "Classical lattice-point visibility asks: from the origin, which integer points $(a,b) \\in \\mathbb{Z}^2$ are visible — meaning the open segment from $(0,0)$ to $(a,b)$ contains no other lattice point? An old theorem says the density of visible points is $6/\\pi^2 = 1/\\zeta(2)$." },
      { k: "p", t: "Chaubey and Pandey generalized this question: instead of a straight line of sight, what if we look along a polynomial curve $y = f(x)$? They conjectured a precise density formula in terms of values of the Riemann zeta function. Tristan and I prove this conjecture for a large family of polynomials by reformulating it as an asymptotic gcd-sum estimate and bringing tools from analytic number theory to bear." },

      { k: "h", t: "Where it sits in my work" },
      { k: "p", t: "This is the first paper I've co-authored from my Dartmouth research — work I've been doing in the math department since arriving on campus. It is the formal write-up of a problem I started thinking about in October 2025, and the methods echo the multiplicative-structure flavor of earlier explorations on this site (roots of unity, even-power factorizations)." },
      { k: "p", t: "If you want the technical version with the proofs, the [arXiv preprint](https://arxiv.org/abs/2604.23050) is the place. If you want the spirit of it without the analytic-number-theory machinery, the paragraphs above are honest." },
    ],
    refs: [
      ["Lobsenz, A. & Phillips, T. — Lattice point visibility along powers of polynomials. arXiv:2604.23050 [math.NT], 2026.", "https://arxiv.org/abs/2604.23050"],
      ["Chaubey, S. & Pandey, A. — On the Visibility Density Conjecture along polynomial curves.", "https://arxiv.org/abs/2604.23050"],
    ],
  },
};

window.ARTICLE_CONTENT = ARTICLE_CONTENT;
