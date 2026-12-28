#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> upTo(2 * n + 1);
    vector<int> piles(2 * n);
    for (int i = 0; i < n; i++) {
        cin >> piles[i];
        piles[i + n] = piles[i];
    }
    for (int i = 0; i < 2 * n; i++) upTo[i + 1] = upTo[i] + piles[i];

    vector<vector<long long>> best(2 * n + 1, vector<long long>(2 * n + 1));
    for (int length = 2; length <= n; length++) {
        for (int start = 0; start + length <= 2 * n; start++) {
            int end = start + length;
            long long cheapest = LLONG_MAX;
            for (int cut = start + 1; cut < end; cut++) {
                cheapest = min(cheapest, best[start][cut] + best[cut][end]);
            }
            best[start][end] = cheapest + upTo[end] - upTo[start];
        }
    }

    long long answer = LLONG_MAX;
    for (int start = 0; start < n; start++) answer = min(answer, best[start][start + n]);
    cout << answer << '\n';
}
