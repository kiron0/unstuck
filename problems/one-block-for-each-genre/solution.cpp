#include <iostream>
#include <vector>
using namespace std;

int main() {
    const long long prime = 998244353;
    const int kinds = 10, sets = 1 << kinds;
    int n;
    cin >> n;
    vector<vector<long long>> ways(sets, vector<long long>(kinds));
    while (n--) {
        int genre;
        cin >> genre;
        genre--;
        for (int used = 0; used < sets; used++) {
            if (!(used >> genre & 1)) continue;
            int before = used ^ (1 << genre);
            long long sum = 2 * ways[used][genre] + (before == 0);
            for (int last = 0; last < kinds; last++) sum += ways[before][last];
            ways[used][genre] = sum % prime;
        }
    }
    long long answer = 0;
    for (const auto& row : ways)
        for (long long count : row) answer += count;
    cout << answer % prime << "\n";
}
