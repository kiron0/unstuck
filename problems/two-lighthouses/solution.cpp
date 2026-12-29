#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> euclid(long long large, long long small) {
    long long factor = 1, following = 0;
    while (small) {
        long long times = large / small;
        tie(large, small) = make_pair(small, large - times * small);
        tie(factor, following) = make_pair(following, factor - times * following);
    }
    return {large, factor};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    while (n--) {
        long long a, p, b, q;
        cin >> a >> p >> b >> q;
        auto [divisor, factor] = euclid(p, q);
        if ((b - a) % divisor) {
            cout << "-1\n";
            continue;
        }
        long long modulus = q / divisor;
        long long steps = (b - a) / divisor % modulus * (factor % modulus) % modulus;
        if (steps < 0) steps += modulus;
        cout << a + steps * p << '\n';
    }
}
