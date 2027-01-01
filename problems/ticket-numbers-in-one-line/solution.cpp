#include <algorithm>
#include <iostream>
using namespace std;

long long m;

struct Block {
    long long p, q, s, t;
};

Block join(const Block& first, const Block& second) {
    return {first.p * second.p % m,
            (first.q * second.p + second.q) % m,
            (first.s * second.p + first.t * second.q + second.s) % m,
            (first.t + second.t) % m};
}

int main() {
    long long left, next, step, rest = 0;
    cin >> left >> next >> step >> m;
    for (long long limit = 10; left > 0; limit *= 10) {
        if (next >= limit) continue;
        long long count = min(left, (limit - next + step - 1) / step);
        Block block{1, 0, 0, 0}, power{limit % m, 1, 0, step % m};
        for (long long steps = count; steps > 0; steps /= 2) {
            if (steps % 2) block = join(block, power);
            power = join(power, power);
        }
        rest = (rest * block.p + next % m * block.q + block.s) % m;
        next += count * step;
        left -= count;
    }
    cout << rest << "\n";
}
