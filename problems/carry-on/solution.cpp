#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long limit;
    cin >> n >> limit;

    const int top = 500 * n;
    vector<long long> lightest(top + 1, LLONG_MAX / 2);
    lightest[0] = 0;
    for (int i = 0; i < n; i++) {
        long long weight;
        int joy;
        cin >> weight >> joy;
        for (int total = top; total >= joy; total--) {
            lightest[total] = min(lightest[total], lightest[total - joy] + weight);
        }
    }

    int answer = top;
    while (lightest[answer] > limit) answer--;
    cout << answer << '\n';
}
