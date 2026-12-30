#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1'000'000;
vector<long long> lenses, answer;

long long clean(int from, int to, long long others) {
    if (to - from == 1) {
        answer[from] = others;
        return lenses[from];
    }
    int middle = (from + to) / 2;
    long long second = 1;
    for (int i = middle; i < to; i++) second = second * lenses[i] % MOD;
    long long first = clean(from, middle, others * second % MOD);
    clean(middle, to, others * first % MOD);
    return first * second % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    lenses.resize(n);
    answer.resize(n);
    for (long long& lens : lenses) {
        cin >> lens;
        lens %= MOD;
    }
    clean(0, n, 1);
    for (long long strength : answer) cout << strength << ' ';
    cout << '\n';
}
