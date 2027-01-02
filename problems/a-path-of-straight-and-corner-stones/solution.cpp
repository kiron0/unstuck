#include <array>
#include <iostream>
using namespace std;

using Table = array<array<long long, 3>, 3>;
const long long PRIME = 1000000007;

Table multiply(const Table& a, const Table& b) {
    Table result{};
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            for (int k = 0; k < 3; k++) result[i][j] = (result[i][j] + a[i][k] * b[k][j]) % PRIME;
    return result;
}

int main() {
    long long n;
    cin >> n;
    Table power{{{2, 0, 1}, {1, 0, 0}, {0, 1, 0}}};
    Table total{{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}}};
    for (long long steps = n; steps > 0; steps /= 2) {
        if (steps % 2) total = multiply(total, power);
        power = multiply(power, power);
    }
    cout << (total[2][0] * 2 + total[2][1] + total[2][2]) % PRIME << "\n";
}
