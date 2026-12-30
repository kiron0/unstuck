#include <bits/stdc++.h>
using namespace std;

int main() {
    string first, second, train;
    cin >> first >> second >> train;
    int n = first.size(), m = second.size();
    const int prime = 1'000'000'007;

    vector<int> ways(n + 1);
    ways[0] = 1;
    for (int taken = 1; taken <= n + m; taken++) {
        char wagon = train[taken - 1];
        for (int i = min(n, taken); i >= max(0, taken - m); i--) {
            int j = taken - i;
            int sum = 0;
            if (j > 0 && second[j - 1] == wagon) sum = ways[i];
            if (i > 0 && first[i - 1] == wagon) sum = (sum + ways[i - 1]) % prime;
            ways[i] = sum;
        }
        if (taken > m) ways[taken - m - 1] = 0;
    }
    cout << ways[n] << '\n';
}
