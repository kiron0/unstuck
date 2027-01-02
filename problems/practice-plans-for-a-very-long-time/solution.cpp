#include <array>
#include <iostream>
using namespace std;

const long long mod = 1000000007;
using Table = array<array<long long, 6>, 6>;

Table join(const Table& a, const Table& b) {
    Table c{};
    for (int i = 0; i < 6; i++) {
        for (int k = 0; k < 6; k++) {
            for (int j = 0; j < 6; j++) c[i][j] = (c[i][j] + a[i][k] * b[k][j]) % mod;
        }
    }
    return c;
}

int main() {
    long long days;
    cin >> days;
    Table step{}, result{};
    for (int from = 0; from < 6; from++) {
        result[from][from] = 1;
        step[from][from / 3 * 3]++;
        if (from % 3 < 2) step[from][from + 1]++;
        if (from < 3) step[from][3]++;
    }
    for (; days > 0; days /= 2) {
        if (days % 2) result = join(result, step);
        step = join(step, step);
    }
    long long answer = 0;
    for (long long count : result[0]) answer += count;
    cout << answer % mod << "\n";
}
